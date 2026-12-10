import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { DEPLOYMENT_TIERS } from "@/data/hostingContent";

interface DeploymentTiersProps {
  onSelectTier: (tierName: string) => void;
}

export function DeploymentTiers({ onSelectTier }: DeploymentTiersProps) {
  const handleSelect = (tierName: string) => {
    onSelectTier(tierName);
    const quoteEl = document.getElementById("quote");
    quoteEl?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="tiers"
      className="border-b border-slate-200 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-700 ring-1 ring-emerald-200">
            Tailored Resource Sizing
          </span>
          <h2 className="mt-4 font-[family-name:var(--font-jakarta)] text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Right-Sized Cloud Tiers — Custom Quoted to Your Workload
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            We don&apos;t force every ERPNext business into generic cookie-cutter
            plans. Tell us your user count, modules, and region (India or UAE),
            and we&apos;ll send a transparent custom quote tailored to your exact
            needs.
          </p>
        </div>

        <div className="mt-14 grid gap-7 lg:grid-cols-3">
          {DEPLOYMENT_TIERS.map((tier) => (
            <div
              key={tier.id}
              className={`relative flex flex-col justify-between rounded-2xl border p-7 transition-all ${
                tier.highlighted
                  ? "border-emerald-500 bg-slate-950 text-white shadow-2xl shadow-emerald-950/15 ring-1 ring-emerald-500/40"
                  : "border-slate-200 bg-slate-50/60 text-slate-900 hover:border-slate-300 hover:bg-white hover:shadow-lg"
              }`}
            >
              {tier.highlighted && (
                <div className="absolute -top-3.5 right-6 inline-flex items-center gap-1 rounded-full bg-emerald-500 px-3 py-1 text-xs font-bold text-slate-950 shadow-sm">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Most Popular</span>
                </div>
              )}

              <div>
                <p
                  className={`font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-wider ${
                    tier.highlighted ? "text-emerald-400" : "text-sky-700"
                  }`}
                >
                  {tier.idealFor}
                </p>
                <h3 className="mt-2 font-[family-name:var(--font-jakarta)] text-2xl font-extrabold">
                  {tier.name}
                </h3>
                <p
                  className={`mt-2.5 text-sm leading-relaxed ${
                    tier.highlighted ? "text-slate-300" : "text-slate-600"
                  }`}
                >
                  {tier.tagline}
                </p>

                <div
                  className={`my-6 rounded-xl border px-4 py-3 text-xs font-semibold ${
                    tier.highlighted
                      ? "border-slate-800 bg-slate-900 text-emerald-300"
                      : "border-slate-200 bg-white text-slate-700"
                  }`}
                >
                  Custom Quote · Tailored CPU, RAM &amp; Worker Sizing
                </div>

                <ul className="space-y-3 text-sm">
                  {tier.specs.map((spec) => (
                    <li key={spec} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          tier.highlighted
                            ? "text-emerald-400"
                            : "text-emerald-600"
                        }`}
                      />
                      <span
                        className={
                          tier.highlighted ? "text-slate-200" : "text-slate-700"
                        }
                      >
                        {spec}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => handleSelect(tier.name)}
                className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold transition-all ${
                  tier.highlighted
                    ? "bg-emerald-500 text-slate-950 hover:bg-emerald-400"
                    : "bg-slate-900 text-white hover:bg-slate-800"
                }`}
              >
                <span>{tier.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
