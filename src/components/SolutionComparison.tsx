"use client";

import { useState } from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import { COMPARISON_CATEGORIES } from "@/data/hostingContent";

export function SolutionComparison() {
  const [activeId, setActiveId] = useState(COMPARISON_CATEGORIES[0].id);
  const current =
    COMPARISON_CATEGORIES.find((cat) => cat.id === activeId) ??
    COMPARISON_CATEGORIES[0];

  return (
    <section
      id="solutions"
      className="border-b border-slate-200 bg-slate-50 bg-light-grid py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-700 ring-1 ring-emerald-200">
            How MDCHub Solves Every Challenge
          </span>
          <h2 className="mt-4 font-[family-name:var(--font-jakarta)] text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Self-Hosted Guesswork vs. MDCHub Managed Cloud
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Select an area below to see exactly how we replace fragile DIY
            server maintenance with automated, Frappe-engineered reliability.
          </p>
        </div>

        {/* Category Switcher */}
        <div
          className="mt-10 flex flex-wrap justify-center gap-2.5"
          role="tablist"
          aria-label="Solution categories"
        >
          {COMPARISON_CATEGORIES.map((category) => {
            const isActive = category.id === current.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(category.id)}
                className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
                  isActive
                    ? "bg-slate-900 text-white shadow-md shadow-slate-900/15"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-100"
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Active Category Card */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/50">
          <div className="border-b border-slate-200 bg-slate-900 px-6 py-5 text-white sm:px-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
              {current.label}
            </p>
            <p className="mt-1 font-[family-name:var(--font-jakarta)] text-lg font-bold sm:text-xl">
              {current.summary}
            </p>
          </div>

          <div className="divide-y divide-slate-200">
            {current.rows.map((row) => (
              <div
                key={row.topic}
                className="grid gap-4 p-6 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-6"
              >
                <div className="lg:col-span-3">
                  <h3 className="font-[family-name:var(--font-jakarta)] text-base font-bold text-slate-900">
                    {row.topic}
                  </h3>
                </div>

                <div className="rounded-xl border border-rose-100 bg-rose-50/70 p-4 lg:col-span-4">
                  <div className="flex items-start gap-2.5">
                    <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-500" />
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-rose-700">
                        DIY Self-Hosted Risk
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-slate-700">
                        {row.selfHosted}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 lg:col-span-5">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                        MDCHub Managed Solution
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-slate-800">
                        {row.mdcManaged}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
