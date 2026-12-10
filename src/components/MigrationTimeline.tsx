import { ArrowRight, CheckCircle2 } from "lucide-react";
import { MIGRATION_STEPS } from "@/data/hostingContent";

export function MigrationTimeline() {
  return (
    <section
      id="migration"
      className="border-b border-slate-200 bg-slate-50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full bg-sky-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-sky-700 ring-1 ring-sky-200">
            Zero-Downtime Onboarding
          </span>
          <h2 className="mt-4 font-[family-name:var(--font-jakarta)] text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Already Running ERPNext Elsewhere? We Migrate You Safely.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Whether you are on AWS, DigitalOcean, Contabo, Frappe Cloud, or an
            in-house office server, our engineers move your database, files, and
            custom apps without losing a single invoice.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {MIGRATION_STEPS.map((step, index) => (
            <div
              key={step.number}
              className="relative flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 font-[family-name:var(--font-mono)] text-sm font-bold text-emerald-400">
                    {step.number}
                  </span>
                  <span className="rounded-full bg-slate-100 px-3 py-1 font-[family-name:var(--font-mono)] text-xs font-semibold text-slate-700">
                    {step.duration}
                  </span>
                </div>

                <h3 className="mt-5 font-[family-name:var(--font-jakarta)] text-xl font-bold text-slate-900">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {step.description}
                </p>
              </div>

              <div className="mt-6 flex items-start gap-2 rounded-xl border border-emerald-100 bg-emerald-50/70 p-3.5 text-xs font-semibold text-emerald-900">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>{step.deliverable}</span>
              </div>

              {index < MIGRATION_STEPS.length - 1 && (
                <ArrowRight
                  aria-hidden="true"
                  className="hidden lg:absolute lg:-right-4 lg:top-1/2 lg:block lg:h-6 lg:w-6 lg:-translate-y-1/2 lg:rounded-full lg:bg-white lg:p-1 lg:text-slate-400 lg:shadow"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
