"use client";

import { useMemo, useState } from "react";

interface IngredientRow {
  id: string;
  name: string;
  packPrice: number;
  servingsPerPack: number;
  servingsUsed: number;
}

interface MealPreset {
  id: string;
  label: string;
  badge: string;
  ingredients: Omit<IngredientRow, "id">[];
}

const PRESETS: MealPreset[] = [
  {
    id: "pbj",
    label: "Classic PB&J + Apple",
    badge: "Lowest Cost",
    ingredients: [
      { name: "Whole wheat bread (2 slices)", packPrice: 3.48, servingsPerPack: 10, servingsUsed: 1 },
      { name: "Peanut butter (2 tbsp)", packPrice: 4.98, servingsPerPack: 28, servingsUsed: 1 },
      { name: "Strawberry jam (1.5 tbsp)", packPrice: 3.28, servingsPerPack: 20, servingsUsed: 1 },
      { name: "Gala apple (1 medium)", packPrice: 4.48, servingsPerPack: 8, servingsUsed: 1 },
      { name: "Pretzel twists (1 oz)", packPrice: 3.98, servingsPerPack: 16, servingsUsed: 1 },
    ],
  },
  {
    id: "turkey-wrap",
    label: "Turkey & Cheese Wrap",
    badge: "Balanced Protein",
    ingredients: [
      { name: "Flour tortilla (1 large)", packPrice: 3.28, servingsPerPack: 8, servingsUsed: 1 },
      { name: "Deli turkey breast (2 oz)", packPrice: 5.98, servingsPerPack: 6, servingsUsed: 1 },
      { name: "Cheddar slice (1 slice)", packPrice: 3.48, servingsPerPack: 12, servingsUsed: 1 },
      { name: "Baby carrots (1 cup)", packPrice: 2.48, servingsPerPack: 8, servingsUsed: 1 },
      { name: "Red grapes (1/2 cup)", packPrice: 4.98, servingsPerPack: 10, servingsUsed: 1 },
    ],
  },
  {
    id: "bento-snack",
    label: "Bento Snack Box",
    badge: "Kid Favorite",
    ingredients: [
      { name: "Whole grain crackers (12 pcs)", packPrice: 3.98, servingsPerPack: 14, servingsUsed: 1 },
      { name: "Cheddar cheese cubes (1.5 oz)", packPrice: 4.48, servingsPerPack: 8, servingsUsed: 1 },
      { name: "Hard-boiled egg (1 large)", packPrice: 3.68, servingsPerPack: 12, servingsUsed: 1 },
      { name: "Strawberries (4 berries)", packPrice: 3.98, servingsPerPack: 8, servingsUsed: 1 },
      { name: "Cucumber slices (1/2 cup)", packPrice: 1.98, servingsPerPack: 5, servingsUsed: 1 },
    ],
  },
  {
    id: "thermos-pasta",
    label: "Hot Thermos Pasta",
    badge: "Warm Lunch",
    ingredients: [
      { name: "Penne pasta (1.5 cups cooked)", packPrice: 1.98, servingsPerPack: 8, servingsUsed: 1 },
      { name: "Marinara sauce (1/2 cup)", packPrice: 3.28, servingsPerPack: 6, servingsUsed: 1 },
      { name: "Frozen turkey meatballs (3 pcs)", packPrice: 6.98, servingsPerPack: 10, servingsUsed: 1 },
      { name: "Clementine mandarin (1 pc)", packPrice: 4.98, servingsPerPack: 12, servingsUsed: 1 },
    ],
  },
  {
    id: "hummus-pita",
    label: "Nut-Free Hummus & Pita",
    badge: "Allergy-Safe",
    ingredients: [
      { name: "Mini pita rounds (2 pcs)", packPrice: 3.48, servingsPerPack: 6, servingsUsed: 1 },
      { name: "Classic hummus (3 tbsp)", packPrice: 3.98, servingsPerPack: 8, servingsUsed: 1 },
      { name: "Yogurt tube (1 tube)", packPrice: 3.98, servingsPerPack: 8, servingsUsed: 1 },
      { name: "Banana (1 medium)", packPrice: 1.78, servingsPerPack: 6, servingsUsed: 1 },
    ],
  },
];

let rowSeq = 100;
function withIds(items: Omit<IngredientRow, "id">[]): IngredientRow[] {
  return items.map((item) => ({ ...item, id: `ing-${++rowSeq}` }));
}

export default function LunchCostCalculator() {
  const [activePreset, setActivePreset] = useState<string>("pbj");
  const [ingredients, setIngredients] = useState<IngredientRow[]>(() =>
    withIds(PRESETS[0].ingredients)
  );
  const [daysPerWeek, setDaysPerWeek] = useState<number>(5);
  const [numKids, setNumKids] = useState<number>(1);
  const [schoolPrice, setSchoolPrice] = useState<number>(3.35);

  const applyPreset = (preset: MealPreset) => {
    setActivePreset(preset.id);
    setIngredients(withIds(preset.ingredients));
  };

  const updateIngredient = (
    id: string,
    field: keyof Omit<IngredientRow, "id">,
    value: string | number
  ) => {
    setActivePreset("custom");
    setIngredients((prev) =>
      prev.map((row) => (row.id === id ? { ...row, [field]: value } : row))
    );
  };

  const addIngredient = () => {
    setActivePreset("custom");
    setIngredients((prev) => [
      ...prev,
      {
        id: `ing-${++rowSeq}`,
        name: "Extra fruit or snack",
        packPrice: 3.5,
        servingsPerPack: 8,
        servingsUsed: 1,
      },
    ]);
  };

  const removeIngredient = (id: string) => {
    setActivePreset("custom");
    setIngredients((prev) => (prev.length > 1 ? prev.filter((r) => r.id !== id) : prev));
  };

  const calc = useMemo(() => {
    const perLunch = ingredients.reduce((sum, row) => {
      const spp = row.servingsPerPack > 0 ? row.servingsPerPack : 1;
      const cost = (Math.max(0, row.packPrice) / spp) * Math.max(0, row.servingsUsed);
      return sum + cost;
    }, 0);

    const packedWeekly = perLunch * daysPerWeek * numKids;
    const packedMonthly = packedWeekly * 4.33;
    const packedSchoolYear = perLunch * (daysPerWeek / 5) * 180 * numKids;

    const schoolWeekly = Math.max(0, schoolPrice) * daysPerWeek * numKids;
    const schoolMonthly = schoolWeekly * 4.33;
    const schoolYear = Math.max(0, schoolPrice) * (daysPerWeek / 5) * 180 * numKids;

    const monthlyDiff = schoolMonthly - packedMonthly; // positive = packed saves money; negative = extra cost vs free/cheap school lunch
    const annualDiff = schoolYear - packedSchoolYear;
    const dailyDiff = schoolPrice - perLunch;

    return {
      perLunch,
      packedWeekly,
      packedMonthly,
      packedSchoolYear,
      schoolWeekly,
      schoolMonthly,
      schoolYear,
      monthlyDiff,
      annualDiff,
      dailyDiff,
    };
  }, [ingredients, daysPerWeek, numKids, schoolPrice]);

  const isFreeSchoolLunch = schoolPrice === 0;
  const packedCheaper = calc.monthlyDiff >= 0;

  return (
    <section
      id="calculator"
      aria-label="Packed Lunch vs. School Lunch Cost Calculator"
      className="card-surface overflow-hidden border-2 border-emerald-700/20 bg-white shadow-xl"
    >
      <div className="border-b border-emerald-950/10 bg-gradient-to-r from-[#0f241e] via-[#133329] to-[#14532d] px-6 py-6 text-white sm:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 px-3 py-1 text-xs font-extrabold text-amber-300">
              🧮 Interactive US School Lunch Calculator
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-white sm:text-3xl">
              Packed Lunch vs. School Lunch Cost Calculator
            </h2>
            <p className="mt-1 text-xs text-emerald-100/80 sm:text-sm">
              Enter your grocery package prices and portions to compare homemade lunchboxes against paid, reduced, or $0.00 free school lunches.
            </p>
          </div>
          <div className="shrink-0 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-right">
            <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-200">
              Your Packed Cost / Lunch
            </div>
            <div className="font-display text-3xl font-extrabold text-amber-300">
              ${calc.perLunch.toFixed(2)}
            </div>
          </div>
        </div>
      </div>

      <div className="p-5 sm:p-8">
        {/* 1-Click Presets */}
        <div className="mb-6">
          <div className="mb-2.5 flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
              1. Pick a Realistic US Lunch Preset (or Customize Below)
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {PRESETS.map((preset) => {
              const active = activePreset === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => applyPreset(preset)}
                  className={`cursor-pointer rounded-xl border px-3.5 py-2 text-left text-xs font-bold transition ${
                    active
                      ? "border-emerald-600 bg-emerald-50 text-emerald-900 shadow-xs"
                      : "border-slate-200 bg-slate-50/70 text-slate-700 hover:border-emerald-300 hover:bg-white"
                  }`}
                >
                  <span className="block">{preset.label}</span>
                  <span className="text-[10px] font-semibold text-emerald-700">
                    {preset.badge}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Ingredient Builder */}
          <div className="lg:col-span-7">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-display text-base font-extrabold text-slate-900">
                2. Ingredients &amp; Portion Math
              </h3>
              <button
                type="button"
                onClick={addIngredient}
                className="cursor-pointer rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-800 hover:bg-emerald-100 transition"
              >
                + Add Ingredient
              </button>
            </div>

            <div className="space-y-2.5">
              <div className="hidden grid-cols-12 gap-2 px-2 text-[11px] font-bold uppercase tracking-wider text-slate-400 sm:grid">
                <div className="col-span-5">Ingredient</div>
                <div className="col-span-2">Pack $</div>
                <div className="col-span-2">Servings</div>
                <div className="col-span-2 text-right">Per Lunch</div>
                <div className="col-span-1"></div>
              </div>

              {ingredients.map((row) => {
                const spp = row.servingsPerPack > 0 ? row.servingsPerPack : 1;
                const rowCost = (Math.max(0, row.packPrice) / spp) * Math.max(0, row.servingsUsed);

                return (
                  <div
                    key={row.id}
                    className="grid grid-cols-12 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/60 p-2.5"
                  >
                    <div className="col-span-12 sm:col-span-5">
                      <input
                        type="text"
                        aria-label="Ingredient name"
                        value={row.name}
                        onChange={(e) => updateIngredient(row.id, "name", e.target.value)}
                        className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800"
                      />
                    </div>
                    <div className="col-span-4 sm:col-span-2">
                      <div className="relative">
                        <span className="pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 text-xs text-slate-400">
                          $
                        </span>
                        <input
                          type="number"
                          min="0"
                          step="0.1"
                          aria-label="Package price in dollars"
                          value={row.packPrice}
                          onChange={(e) =>
                            updateIngredient(row.id, "packPrice", parseFloat(e.target.value) || 0)
                          }
                          className="w-full rounded-lg border border-slate-200 bg-white py-1.5 pl-5 pr-1.5 text-xs font-semibold text-slate-800"
                        />
                      </div>
                    </div>
                    <div className="col-span-4 sm:col-span-2">
                      <input
                        type="number"
                        min="1"
                        step="1"
                        aria-label="Servings per package"
                        value={row.servingsPerPack}
                        onChange={(e) =>
                          updateIngredient(
                            row.id,
                            "servingsPerPack",
                            Math.max(1, parseFloat(e.target.value) || 1)
                          )
                        }
                        className="w-full rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs font-semibold text-slate-800"
                        title="Servings per package"
                      />
                    </div>
                    <div className="col-span-3 text-right font-display text-sm font-extrabold text-emerald-800 sm:col-span-2">
                      ${rowCost.toFixed(2)}
                    </div>
                    <div className="col-span-1 text-right">
                      <button
                        type="button"
                        onClick={() => removeIngredient(row.id)}
                        aria-label={`Remove ${row.name}`}
                        className="cursor-pointer rounded-md px-1.5 py-1 text-xs font-bold text-slate-400 hover:bg-red-50 hover:text-red-600"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Schedule & School Price Controls */}
            <div className="mt-6 rounded-2xl border border-emerald-950/10 bg-[#fafaf7] p-4 sm:p-5">
              <h3 className="font-display text-sm font-extrabold text-slate-900">
                3. Your School Schedule &amp; Cafeteria Price
              </h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600">
                    Packed Days / Week: <span className="text-emerald-700">{daysPerWeek}</span>
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="5"
                    step="1"
                    value={daysPerWeek}
                    onChange={(e) => setDaysPerWeek(Number(e.target.value))}
                    className="mt-2 w-full accent-emerald-700"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400">
                    <span>1 day</span>
                    <span>3 days</span>
                    <span>5 days</span>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600">
                    Number of Kids
                  </label>
                  <select
                    value={numKids}
                    onChange={(e) => setNumKids(Number(e.target.value))}
                    className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-800"
                  >
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? "Child" : "Children"}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600">
                    School Lunch Price ($/day)
                  </label>
                  <div className="relative mt-1.5">
                    <span className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
                      $
                    </span>
                    <input
                      type="number"
                      min="0"
                      max="15"
                      step="0.05"
                      value={schoolPrice}
                      onChange={(e) =>
                        setSchoolPrice(Math.max(0, parseFloat(e.target.value) || 0))
                      }
                      className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-6 pr-2.5 text-xs font-bold text-slate-800"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5">
                <span className="self-center text-[10px] font-bold text-slate-500">
                  Quick US School Rates:
                </span>
                {[
                  { label: "$0.00 Free Lunch", val: 0 },
                  { label: "$0.40 Reduced", val: 0.4 },
                  { label: "$3.25 Elementary", val: 3.25 },
                  { label: "$3.75 Middle/High", val: 3.75 },
                ].map((q) => (
                  <button
                    key={q.label}
                    type="button"
                    onClick={() => setSchoolPrice(q.val)}
                    className={`cursor-pointer rounded-full border px-2.5 py-1 text-[10px] font-bold transition ${
                      schoolPrice === q.val
                        ? "border-emerald-600 bg-emerald-600 text-white"
                        : "border-slate-200 bg-white text-slate-600 hover:border-emerald-300"
                    }`}
                  >
                    {q.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Live Comparison Output */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            <div
              className={`rounded-2xl border-2 p-5 sm:p-6 ${
                packedCheaper
                  ? "border-emerald-500 bg-gradient-to-br from-emerald-50 via-white to-lime-50"
                  : "border-amber-400 bg-gradient-to-br from-amber-50 via-white to-orange-50"
              }`}
            >
              <span
                className={`inline-block rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider ${
                  packedCheaper
                    ? "bg-emerald-600 text-white"
                    : "bg-amber-500 text-slate-950"
                }`}
              >
                {isFreeSchoolLunch
                  ? "Free School Lunch Comparison ($0.00)"
                  : packedCheaper
                  ? "Monthly Savings by Packing"
                  : "Monthly Net Difference"}
              </span>

              <div className="mt-3 flex items-baseline gap-2">
                <span className="font-display text-4xl font-extrabold text-[#0f241e]">
                  {packedCheaper ? "+" : "-"}${Math.abs(calc.monthlyDiff).toFixed(2)}
                </span>
                <span className="text-xs font-bold text-slate-500">/ month</span>
              </div>

              <p className="mt-2 text-xs leading-relaxed text-slate-700">
                {isFreeSchoolLunch ? (
                  <>
                    With a <strong>$0.00 free school lunch</strong>, packing from home costs{" "}
                    <strong>${calc.packedMonthly.toFixed(2)}/month</strong> (
                    <strong>${calc.perLunch.toFixed(2)}/day</strong>) for{" "}
                    {numKids} {numKids === 1 ? "child" : "children"}—helping you decide when
                    nutrition, allergy control, or reducing uneaten cafeteria food is worth it.
                  </>
                ) : packedCheaper ? (
                  <>
                    Packing at <strong>${calc.perLunch.toFixed(2)}/lunch</strong> beats your{" "}
                    <strong>${schoolPrice.toFixed(2)}</strong> cafeteria price by{" "}
                    <strong>${calc.dailyDiff.toFixed(2)}/day</strong>, saving{" "}
                    <strong>${calc.annualDiff.toFixed(2)}</strong> over a 180-day school year.
                  </>
                ) : (
                  <>
                    At <strong>${calc.perLunch.toFixed(2)}/lunch</strong> vs. a{" "}
                    <strong>${schoolPrice.toFixed(2)}</strong> school meal, packing costs{" "}
                    <strong>${Math.abs(calc.dailyDiff).toFixed(2)}/day</strong> extra. Switch to a
                    lower-cost preset or bulk staples to flip into savings.
                  </>
                )}
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-200/80 pt-4 text-xs">
                <div className="rounded-xl bg-white/90 p-3 border border-slate-200/80">
                  <div className="text-[10px] font-bold uppercase text-slate-400">
                    Packed Monthly
                  </div>
                  <div className="mt-0.5 font-display text-lg font-extrabold text-emerald-800">
                    ${calc.packedMonthly.toFixed(2)}
                  </div>
                  <div className="text-[10px] text-slate-500">
                    ${calc.packedWeekly.toFixed(2)} / week
                  </div>
                </div>
                <div className="rounded-xl bg-white/90 p-3 border border-slate-200/80">
                  <div className="text-[10px] font-bold uppercase text-slate-400">
                    School Monthly
                  </div>
                  <div className="mt-0.5 font-display text-lg font-extrabold text-slate-800">
                    ${calc.schoolMonthly.toFixed(2)}
                  </div>
                  <div className="text-[10px] text-slate-500">
                    ${calc.schoolWeekly.toFixed(2)} / week
                  </div>
                </div>
                <div className="col-span-2 rounded-xl bg-white/90 p-3 border border-slate-200/80 flex items-center justify-between">
                  <div>
                    <div className="text-[10px] font-bold uppercase text-slate-400">
                      180-Day School Year Packed Total
                    </div>
                    <div className="font-display text-base font-extrabold text-slate-900">
                      ${calc.packedSchoolYear.toFixed(2)} vs. ${calc.schoolYear.toFixed(2)} school
                    </div>
                  </div>
                  <span className="rounded-lg bg-emerald-100 px-2.5 py-1 text-[11px] font-extrabold text-emerald-900">
                    {daysPerWeek}d/wk
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#0f241e] p-4 text-white">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-extrabold text-amber-300">
                    💡 Reusable Gear ROI Tip
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-300">
                    A $25 leakproof bento box + $10 ice packs last 3+ school years (~$0.06/lunch amortized) and eliminate $55/year in disposable baggies.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
