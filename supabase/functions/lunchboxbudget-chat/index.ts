import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "jsr:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
};

const OPENAI_API_KEY = Deno.env.get("OPENAI_API_KEY") || "";
const SUPABASE_URL = Deno.env.get("SUPABASE_URL") || "";
const SUPABASE_SERVICE_ROLE_KEY =
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

const SITE = "https://lunchboxbudget.com";
const AMAZON_TAG_US = "lunchboxbudget-20";
const AMAZON_TAG_ES = "lunchboxbudget-21";
const DEFAULT_MODEL = "gpt-4o-mini";

interface AmazonCard {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  urlUS: string;
  urlES: string;
}

const AMAZON_PICKS: Record<string, AmazonCard> = {
  "bentgo-kids-leakproof-bento": {
    id: "bentgo-kids-leakproof-bento",
    badge: "Best Overall Bento",
    title: "5-Compartment Leakproof Kids Bento Lunch Box",
    subtitle: "Drop-proof rubberized edges and silicone-sealed compartments for mess-free school packing.",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("Bentgo Kids 5 compartment leakproof bento box")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("fiambrera bento infantil 5 compartimentos")}&tag=${AMAZON_TAG_ES}`,
  },
  "thermos-funtainer-12oz": {
    id: "thermos-funtainer-12oz",
    badge: "Best Hot Food Jar",
    title: "12 oz Vacuum-Insulated Stainless Steel Food Jar",
    subtitle: "Keeps pasta, soup, and leftovers hot for 5+ hours until lunchtime with a kid-friendly wide mouth.",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("Thermos Funtainer 12 oz stainless steel food jar")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("termo comida solida acero inoxidable infantil")}&tag=${AMAZON_TAG_ES}`,
  },
  "insulated-lunch-bag-dual": {
    id: "insulated-lunch-bag-dual",
    badge: "Best Insulated Bag",
    title: "Double-Deck Insulated School Lunch Bag with Ice Pack Pocket",
    subtitle: "Fits bento boxes and upright thermoses with wipe-clean PEVA lining and reinforced seams.",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("insulated kids school lunch bag leakproof lining")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("bolsa termica porta alimentos escolar")}&tag=${AMAZON_TAG_ES}`,
  },
  "slim-ice-packs-set": {
    id: "slim-ice-packs-set",
    badge: "Food Safety Essential",
    title: "Ultra-Slim Reusable Lunchbox Ice Packs (Set of 4)",
    subtitle: "Keeps dairy, deli meat, and yogurt below 40°F for 6+ hours without taking up container space.",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("ultra slim reusable lunch box ice packs 4 pack")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("acumuladores frio finos fiambrera")}&tag=${AMAZON_TAG_ES}`,
  },
};

const jsonRes = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    if (req.method === "GET") {
      const { data: cfg } = await supabase
        .from("lunchboxbudget_chat_config")
        .select("*")
        .eq("id", "default")
        .maybeSingle();

      return jsonRes({
        is_enabled: cfg?.is_enabled ?? true,
        ai_model: cfg?.ai_model ?? DEFAULT_MODEL,
        welcome_message:
          cfg?.welcome_message ||
          "Hi! 👋 I am the LunchboxBudget.com AI Meal & Cost Advisor (mini model). Ask me to compare packed vs. school lunch costs (even $0 free lunch), build a budget weekly menu, or pick the right bento box or thermos!",
      });
    }

    const body = await req.json();

    if (body.mode === "track_click") {
      await supabase.from("lunchboxbudget_chat_clicks").insert({
        session_id: body.session_id || null,
        visitor_id: body.visitor_id || "web",
        article_slug: body.article_slug || null,
        article_title: body.article_title || null,
        category: body.category || null,
        target_url: body.target_url || SITE,
        page_url: body.page_url || SITE,
      });
      if (body.session_id) {
        const { data: sess } = await supabase
          .from("lunchboxbudget_chat_sessions")
          .select("clicks_count, clicked_urls")
          .eq("id", body.session_id)
          .maybeSingle();
        if (sess) {
          const urls = Array.isArray(sess.clicked_urls) ? sess.clicked_urls : [];
          await supabase
            .from("lunchboxbudget_chat_sessions")
            .update({
              clicks_count: (sess.clicks_count || 0) + 1,
              clicked_urls: [...urls.slice(-19), body.target_url || SITE],
            })
            .eq("id", body.session_id);
        }
      }
      return jsonRes({ ok: true });
    }

    const userMessage = String(body.message || "").trim();
    if (!userMessage) return jsonRes({ error: "Message is required" }, 400);

    const visitorId = String(body.visitor_id || "web");
    const pageUrl = String(body.page_url || SITE);
    let sessionId: string | null = body.session_id || null;

    const { data: cfg } = await supabase
      .from("lunchboxbudget_chat_config")
      .select("*")
      .eq("id", "default")
      .maybeSingle();

    if (cfg && cfg.is_enabled === false) {
      return jsonRes({ error: "Chat is currently disabled" }, 503);
    }

    const modelToUse = cfg?.ai_model || DEFAULT_MODEL;
    const temperature = Number(cfg?.temperature ?? 0.35);

    if (!sessionId) {
      const { data: newSess } = await supabase
        .from("lunchboxbudget_chat_sessions")
        .insert({
          visitor_id: visitorId,
          page_url: pageUrl,
          user_agent: req.headers.get("user-agent") || null,
          first_user_message: userMessage,
          last_user_message: userMessage,
          messages_count: 1,
          model_used: modelToUse,
        })
        .select("id")
        .single();
      sessionId = newSess?.id || null;
    } else {
      const { data: curSess } = await supabase
        .from("lunchboxbudget_chat_sessions")
        .select("messages_count")
        .eq("id", sessionId)
        .maybeSingle();
      await supabase
        .from("lunchboxbudget_chat_sessions")
        .update({
          last_user_message: userMessage,
          messages_count: (curSess?.messages_count || 0) + 1,
          last_message_at: new Date().toISOString(),
        })
        .eq("id", sessionId);
    }

    if (sessionId) {
      await supabase.from("lunchboxbudget_chat_messages").insert({
        session_id: sessionId,
        role: "user",
        content: userMessage,
        model: modelToUse,
      });
    }

    const history = Array.isArray(body.history) ? body.history.slice(-8) : [];
    const systemPrompt = `You are the LunchboxBudget.com AI School Lunch Cost & Gear Advisor for US families. Always respond in clear, helpful English.
Help parents calculate packed lunch costs vs. US school cafeteria prices (including $0.00 free school lunch comparisons where families weigh nutrition, allergies, or picky-eater waste), plan budget-friendly weekly menus, and choose durable bento boxes, insulated lunch bags, thermoses, and ice packs.
Keep answers practical, concise, and grounded in realistic US grocery prices.
Return ONLY valid JSON with this exact shape:
{
  "reply": "string (markdown allowed, concise and actionable)",
  "recommended_product_ids": ["optional array of 0-2 IDs from: bentgo-kids-leakproof-bento, thermos-funtainer-12oz, insulated-lunch-bag-dual, slim-ice-packs-set"],
  "suggested_options": ["2 to 3 short follow-up questions"]
}
${cfg?.custom_instructions ? `\nExtra instructions: ${cfg.custom_instructions}` : ""}`;

    const messagesPayload = [
      { role: "system", content: systemPrompt },
      ...history.map((m: { role: string; content: string }) => ({
        role: m.role === "assistant" ? "assistant" : "user",
        content: String(m.content || ""),
      })),
      { role: "user", content: userMessage },
    ];

    const aiRes = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: modelToUse,
        temperature,
        response_format: { type: "json_object" },
        messages: messagesPayload,
      }),
    });

    const aiJson = await aiRes.json();
    const rawContent = aiJson?.choices?.[0]?.message?.content || "{}";
    let parsed: {
      reply?: string;
      recommended_product_ids?: string[];
      suggested_options?: string[];
    } = {};
    try {
      parsed = JSON.parse(rawContent);
    } catch {
      parsed = { reply: rawContent };
    }

    const replyText =
      parsed.reply ||
      "Here is a quick tip: packing a balanced homemade lunch typically costs $1.85–$2.95 per day depending on protein and fruit choices.";
    const recProducts = (parsed.recommended_product_ids || [])
      .map((id) => AMAZON_PICKS[id])
      .filter(Boolean)
      .slice(0, 2);
    const suggestedOptions = Array.isArray(parsed.suggested_options)
      ? parsed.suggested_options.slice(0, 3)
      : [
          "Compare a $2.25 packed lunch vs $3.50 school lunch",
          "5-day budget lunch menu under $15/week",
          "Best leakproof bento box for elementary kids",
        ];

    const usage = aiJson?.usage || {};
    const pTok = Number(usage.prompt_tokens || 0);
    const cTok = Number(usage.completion_tokens || 0);
    const tTok = Number(usage.total_tokens || pTok + cTok);
    const costUsd = (pTok * 0.15 + cTok * 0.6) / 1_000_000;

    if (sessionId) {
      await supabase.from("lunchboxbudget_chat_messages").insert({
        session_id: sessionId,
        role: "assistant",
        content: replyText,
        recommended_products: recProducts,
        suggested_options: suggestedOptions,
        model: modelToUse,
        prompt_tokens: pTok,
        completion_tokens: cTok,
        total_tokens: tTok,
        cost_usd: costUsd,
      });

      const { data: curSess } = await supabase
        .from("lunchboxbudget_chat_sessions")
        .select("prompt_tokens, completion_tokens, total_tokens, estimated_cost_usd, messages_count")
        .eq("id", sessionId)
        .maybeSingle();

      await supabase
        .from("lunchboxbudget_chat_sessions")
        .update({
          messages_count: (curSess?.messages_count || 1) + 1,
          prompt_tokens: (curSess?.prompt_tokens || 0) + pTok,
          completion_tokens: (curSess?.completion_tokens || 0) + cTok,
          total_tokens: (curSess?.total_tokens || 0) + tTok,
          estimated_cost_usd: Number(curSess?.estimated_cost_usd || 0) + costUsd,
          last_message_at: new Date().toISOString(),
        })
        .eq("id", sessionId);
    }

    await supabase.from("token_usage").insert({
      source: "LunchboxBudget.com",
      content_type: "ai_chat",
      model: modelToUse,
      prompt_tokens: pTok,
      completion_tokens: cTok,
      total_tokens: tTok,
      images_generated: 0,
      estimated_cost_usd: costUsd,
      slug: "chat",
    });

    return jsonRes({
      session_id: sessionId,
      reply: replyText,
      recommended_products: recProducts,
      suggested_options: suggestedOptions,
      model: modelToUse,
    });
  } catch (e) {
    return jsonRes(
      { error: String((e as Error).message || e) },
      500
    );
  }
});
