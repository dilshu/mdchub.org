import {
  Check,
  Code2,
  Cpu,
  Database,
  HardDriveDownload,
  KeyRound,
  Layers,
  MapPin,
  Shield,
} from "lucide-react";
import { ARCHITECTURE_LAYERS, SITE_CONFIG } from "@/data/hostingContent";

const LAYER_ICONS = [Shield, Cpu, Database, HardDriveDownload];

const GUARANTEES = [
  {
    icon: KeyRound,
    title: "100% Data Ownership",
    description:
      "Zero lock-in. Export your complete MariaDB SQL dump, attachments, and custom apps whenever you want.",
  },
  {
    icon: Code2,
    title: "Custom Frappe Apps Welcome",
    description:
      "Run custom Git-hosted apps, GST/VAT e-invoicing connectors, biometric syncs, and custom print formats freely.",
  },
  {
    icon: Layers,
    title: "Dedicated Staging Clones",
    description:
      "Test new workflows, reports, or version upgrades on a safe mirror of your site before users ever see them.",
  },
];

export function ArchitectureSection() {
  return (
    <section
      id="architecture"
      className="bg-slate-950 bg-cloud-grid py-20 text-white sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-sky-300">
            Under the Hood — Explained Simply
          </span>
          <h2 className="mt-4 font-[family-name:var(--font-jakarta)] text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Enterprise Frappe Cloud Architecture Across India &amp; UAE
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            Instead of cramming your web server, database, and background jobs
            onto one fragile VM, MDCHub separates every layer for speed,
            isolation, and recoverability.
          </p>
        </div>

        {/* 4-Layer Architecture Flow */}
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {ARCHITECTURE_LAYERS.map((layer, index) => {
            const Icon = LAYER_ICONS[index % LAYER_ICONS.length];
            return (
              <div
                key={layer.step}
                className="relative flex flex-col rounded-2xl border border-slate-800 bg-slate-900/80 p-6 transition-colors hover:border-emerald-500/40"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-[family-name:var(--font-mono)] text-xs font-bold text-slate-500">
                    LAYER {layer.step}
                  </span>
                </div>

                <h3 className="mt-5 font-[family-name:var(--font-jakarta)] text-lg font-bold text-white">
                  {layer.name}
                </h3>
                <p className="mt-1.5 text-xs font-medium text-sky-300">
                  {layer.role}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-slate-800 pt-4 text-sm text-slate-300">
                  {layer.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* India & UAE Regions + Core Guarantees */}
        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              Regional Data Residency &amp; Speed
            </p>
            <h3 className="mt-1.5 font-[family-name:var(--font-jakarta)] text-xl font-bold text-white">
              Choose Your Primary Cloud Region
            </h3>
            <div className="mt-5 space-y-3.5">
              {SITE_CONFIG.regions.map((region) => (
                <div
                  key={region.name}
                  className="rounded-xl border border-slate-800 bg-slate-950/80 p-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-emerald-400" />
                      <span className="font-semibold text-white">
                        {region.name}
                      </span>
                    </div>
                    <span className="rounded bg-slate-800 px-2 py-0.5 font-[family-name:var(--font-mono)] text-[11px] font-semibold text-sky-300">
                      {region.locations}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {region.latencyNote}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
            {GUARANTEES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/70 p-6"
                >
                  <div>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-sky-500/15 text-sky-400">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h4 className="mt-4 font-[family-name:var(--font-jakarta)] text-base font-bold text-white">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
