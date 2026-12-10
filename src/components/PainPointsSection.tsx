import {
  AlertOctagon,
  Clock,
  DatabaseZap,
  GitBranch,
  Headset,
  ShieldAlert,
} from "lucide-react";
import { PAIN_POINTS } from "@/data/hostingContent";

const PAIN_ICONS = [
  GitBranch,
  AlertOctagon,
  DatabaseZap,
  Clock,
  ShieldAlert,
  Headset,
];

export function PainPointsSection() {
  return (
    <section
      id="pain-points"
      className="border-b border-slate-200 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full bg-rose-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-rose-700 ring-1 ring-rose-200">
            The Hidden Cost of DIY Hosting
          </span>
          <h2 className="mt-4 font-[family-name:var(--font-jakarta)] text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Why Self-Hosting ERPNext Becomes a Business Bottleneck
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            ERPNext is powerful open-source software, but running the full Frappe
            stack—MariaDB, Redis, Python virtualenvs, Supervisor, Nginx, and
            PDF engines—on a raw VPS creates silent risks that hurt daily
            operations.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PAIN_POINTS.map((pain, index) => {
            const Icon = PAIN_ICONS[index % PAIN_ICONS.length];
            return (
              <article
                key={pain.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/60 p-6 transition-all hover:border-rose-200 hover:bg-white hover:shadow-lg hover:shadow-slate-200/60"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-100 text-rose-600">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-800 ring-1 ring-amber-200">
                      {pain.tag}
                    </span>
                  </div>

                  <h3 className="mt-5 font-[family-name:var(--font-jakarta)] text-lg font-bold text-slate-900">
                    {pain.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {pain.description}
                  </p>
                </div>

                <div className="mt-6 space-y-2 border-t border-slate-200/80 pt-4">
                  <p className="text-xs font-semibold text-rose-700">
                    Business Impact:{" "}
                    <span className="font-normal text-slate-700">
                      {pain.businessImpact}
                    </span>
                  </p>
                  <p className="font-[family-name:var(--font-mono)] text-[11px] text-slate-500">
                    {pain.technicalCause}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
