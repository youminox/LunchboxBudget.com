"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/site";
import { AMAZON_TAG_ES, AMAZON_TAG_US, detectUserAmazonRegion } from "@/lib/amazon";

interface RecommendedProduct {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  urlUS: string;
  urlES?: string;
}

interface ChatMsg {
  id: string;
  role: "user" | "assistant";
  text: string;
  options?: string[];
  products?: RecommendedProduct[];
}

const DEFAULT_WELCOME =
  "Hi! 👋 I am the LunchboxBudget.com AI Meal & Cost Advisor (mini model). Ask me to compare packed vs. school lunch costs (even $0 free lunch), build a budget weekly menu, or pick the right bento box or thermos!";

const INITIAL_CHIPS = [
  "Compare $2.25 packed lunch vs $3.50 school lunch",
  "Is packing worth it if school lunch is $0 free?",
  "5-day kids lunch menu under $12/week",
  "Best leakproof bento box + thermos combo",
];

const K_VISITOR = "lbb_chat_visitor_v1";
const K_SESSION = "lbb_chat_session_v1";
const K_MESSAGES = "lbb_chat_messages_v1";

export default function LunchboxChatWidget() {
  const [open, setOpen] = useState(false);
  const [enabled, setEnabled] = useState(true);
  const [welcome, setWelcome] = useState(DEFAULT_WELCOME);
  const [messages, setMessages] = useState<ChatMsg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [visitorId, setVisitorId] = useState("web");
  const [region, setRegion] = useState<"US" | "ES">("US");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    try {
      let vid = window.localStorage.getItem(K_VISITOR);
      if (!vid) {
        vid = `lbb_${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36)}`;
        window.localStorage.setItem(K_VISITOR, vid);
      }
      setVisitorId(vid);

      const savedSession = window.localStorage.getItem(K_SESSION);
      if (savedSession) setSessionId(savedSession);

      const savedMsgs = window.localStorage.getItem(K_MESSAGES);
      if (savedMsgs) {
        const parsed = JSON.parse(savedMsgs);
        if (Array.isArray(parsed)) setMessages(parsed);
      }
    } catch {
      // ignore storage errors
    }

    fetch(CHAT_ENDPOINT)
      .then((r) => r.json())
      .then((d) => {
        if (d?.is_enabled === false) setEnabled(false);
        if (d?.welcome_message) setWelcome(d.welcome_message);
      })
      .catch(() => {});

    const onOpen = () => setOpen(true);
    window.addEventListener(OPEN_CHAT_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (open) {
      setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: "smooth" }), 60);
    }
  }, [messages, open, loading]);

  const persist = (nextMsgs: ChatMsg[], nextSid?: string | null) => {
    setMessages(nextMsgs);
    try {
      window.localStorage.setItem(K_MESSAGES, JSON.stringify(nextMsgs.slice(-20)));
      if (nextSid) window.localStorage.setItem(K_SESSION, nextSid);
    } catch {
      // ignore
    }
  };

  const trackClick = (targetUrl: string, title?: string) => {
    fetch(CHAT_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        mode: "track_click",
        session_id: sessionId,
        visitor_id: visitorId,
        article_title: title || null,
        target_url: targetUrl,
        page_url: typeof window !== "undefined" ? window.location.href : "https://lunchboxbudget.com/",
      }),
      keepalive: true,
    }).catch(() => {});
  };

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMsg = {
      id: `u-${Date.now()}`,
      role: "user",
      text: trimmed,
    };
    const nextList = [...messages, userMsg];
    persist(nextList);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          session_id: sessionId,
          visitor_id: visitorId,
          page_url: typeof window !== "undefined" ? window.location.href : "https://lunchboxbudget.com/",
          history: nextList.slice(-8).map((m) => ({
            role: m.role,
            content: m.text,
          })),
        }),
      });
      const data = await res.json();
      const newSid = data.session_id || sessionId;
      if (newSid) setSessionId(newSid);

      const botMsg: ChatMsg = {
        id: `a-${Date.now()}`,
        role: "assistant",
        text: data.reply || "I can help you estimate your packed lunch savings or compare bento boxes and thermoses!",
        products: Array.isArray(data.recommended_products) ? data.recommended_products : [],
        options: Array.isArray(data.suggested_options) ? data.suggested_options : [],
      };
      persist([...nextList, botMsg], newSid);
    } catch {
      persist([
        ...nextList,
        {
          id: `err-${Date.now()}`,
          role: "assistant",
          text: "Connection hiccup—please try sending your question again in a moment.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  if (!enabled) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open LunchboxBudget AI Advisor Chat"
          className="flex cursor-pointer items-center gap-2.5 rounded-full border border-emerald-400/40 bg-[#0f241e] px-5 py-3.5 text-sm font-extrabold text-white shadow-2xl transition hover:scale-105 hover:bg-[#14332a]"
        >
          <span className="text-lg">🍱</span>
          <span>Lunch Cost AI</span>
          <span className="inline-block h-2 w-2 rounded-full bg-lime-400" />
        </button>
      ) : (
        <div className="flex h-[520px] w-[360px] max-w-[calc(100vw-24px)] flex-col overflow-hidden rounded-3xl border border-emerald-950/15 bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-[#0f241e] px-4 py-3.5 text-white">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-600 text-base">
                🍱
              </span>
              <div>
                <div className="font-display text-sm font-extrabold leading-tight">
                  LunchboxBudget AI
                </div>
                <div className="text-[10px] font-semibold text-emerald-300">
                  US Meal &amp; Gear Advisor · mini
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="cursor-pointer rounded-lg px-2 py-1 text-xs font-bold text-slate-300 hover:bg-white/10 hover:text-white"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-[#f8faf9] p-4 text-xs">
            <div className="rounded-2xl border border-emerald-100 bg-white p-3.5 text-slate-700 shadow-2xs">
              <p className="leading-relaxed">{welcome}</p>
              {messages.length === 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {INITIAL_CHIPS.map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => sendMessage(chip)}
                      className="cursor-pointer rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-left text-[11px] font-semibold text-emerald-900 hover:bg-emerald-100"
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                    m.role === "user"
                      ? "bg-emerald-700 text-white"
                      : "border border-slate-200 bg-white text-slate-800 shadow-2xs"
                  }`}
                >
                  <p className="whitespace-pre-line">{m.text}</p>
                </div>

                {m.products && m.products.length > 0 && (
                  <div className="mt-2 w-[90%] space-y-2">
                    {m.products.map((p) => {
                      const rawUrl = region === "ES" && p.urlES ? p.urlES : p.urlUS;
                      const url = rawUrl.includes("tag=")
                        ? rawUrl
                        : `${rawUrl}${rawUrl.includes("?") ? "&" : "?"}tag=${region === "ES" ? AMAZON_TAG_ES : AMAZON_TAG_US}`;
                      return (
                        <a
                          key={p.id}
                          href={url}
                          target="_blank"
                          rel="nofollow sponsored noopener noreferrer"
                          onClick={() => trackClick(url, p.title)}
                          className="block rounded-xl border border-amber-300 bg-amber-50/90 p-2.5 hover:bg-amber-100/80 transition"
                        >
                          <div className="text-[10px] font-extrabold uppercase text-amber-800">
                            {p.badge}
                          </div>
                          <div className="mt-0.5 font-display text-xs font-extrabold text-slate-900">
                            {p.title}
                          </div>
                          <div className="mt-1 text-[11px] font-bold text-emerald-800">
                            Check Price on {region === "ES" ? "Amazon.es" : "Amazon.com"} →
                          </div>
                        </a>
                      );
                    })}
                  </div>
                )}

                {m.options && m.options.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {m.options.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => sendMessage(opt)}
                        className="cursor-pointer rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[10px] font-semibold text-slate-700 hover:border-emerald-400"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="inline-block rounded-2xl border border-slate-200 bg-white px-3.5 py-2 text-xs text-slate-500">
                Calculating...
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <form onSubmit={handleSubmit} className="border-t border-slate-200 bg-white p-2.5">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about lunch costs, menus, or gear..."
                className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-800 focus:border-emerald-500 focus:outline-none"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="cursor-pointer rounded-xl bg-emerald-700 px-3.5 py-2 text-xs font-extrabold text-white disabled:opacity-50"
              >
                Send
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
