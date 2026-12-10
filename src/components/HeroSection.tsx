"use client";

import { useState } from "react";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Database,
  Globe2,
  Lock,
  MessageCircle,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { getWhatsAppUrl } from "@/data/hostingContent";

const MANAGED_CHECKS = [
  { label: "Frappe Bench & Workers", status: "4 Dedicated Workers Healthy", ok: true },
  { label: "Staging Update Sandbox", status: "v15 Patch Verified Safely", ok: true },
  { label: "Off-Site 3-2-1 Backups", status: "DB + Files Verified 12m ago", ok: true },
  { label: "MariaDB & Dual Redis", status: "InnoDB Tuned · 0 Lock Waits", ok: true },
  { label: "WAF + Automated SSL", status: "TLS 1.3 Active · Private VPC", ok: true },
];

const SELF_HOSTED_ALERTS = [
  { label: "Frappe Bench & Workers", status: "Supervisor worker crashed on update", ok: false },
  { label: "Staging Update Sandbox", status: "None — live DB patched directly", ok: false },
  { label: "Off-Site 3-2-1 Backups", status: "Warning: private/files missing", ok: false },
  { label: "MariaDB & Dual Redis", status: "Default config · slow PDF queue", ok: false },
  { label: "WAF + Automated SSL", status: "Certbot renewal failed 4d ago", ok: false },
];

export function HeroSection() {
  const [previewMode, setPreviewMode] = useState<"managed" | "diy">("managed");
  const rows = previewMode === "managed" ? MANAGED_CHECKS : SELF_HOSTED_ALERTS;

  return (
    <section className="relative overflow-hidden bg-slate-950 bg-cloud-grid pb-20 pt-14 text-white sm:pb-24 sm:pt-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <div className="lg:col-span-7">
          <div className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-300">
            <Globe2 className="h-3.5 w-3.5" />
            <span>Managed ERPNext Cloud · India &amp; UAE Regions</span>
          </div>

          <h1 className="font-[family-name:var(--font-jakarta)] text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
            Run ERPNext Without{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-sky-400 bg-clip-text text-transparent">
              Server Crashes, Broken Updates,
            </span>{" "}
            or DevOps Headaches.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Self-hosting ERPNext on a raw VPS looks cheap—until a failed{" "}
            <code className="rounded bg-slate-800/90 px-1.5 py-0.5 font-[family-name:var(--font-mono)] text-sm text-emerald-300">
              bench update
            </code>
            , sluggish MariaDB report, or unverified backup stalls your business.{" "}
            <strong className="font-semibold text-white">MDCHub Cloud</strong>{" "}
            engineers, secures, backs up, and monitors your ERPNext stack 24/7 so
            your team focuses strictly on growth.
          </p>

          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <a
              href="#quote"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-500/25 transition-all hover:bg-emerald-400"
            >
              <span>Get a Custom Hosting Quote</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/90 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-emerald-500/50 hover:bg-slate-800"
            >
              <MessageCircle className="h-4 w-4 text-emerald-400" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          <div className="mt-9 grid grid-cols-2 gap-4 border-t border-slate-800/90 pt-7 sm:grid-cols-3">
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
              <div>
                <p className="text-sm font-semibold text-white">Zero-Downtime</p>
                <p className="text-xs text-slate-400">Staging-tested upgrades</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Database className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" />
              <div>
                <p className="text-sm font-semibold text-white">3-2-1 Backups</p>
                <p className="text-xs text-slate-400">Verified DB + private files</p>
              </div>
            </div>
            <div className="col-span-2 flex items-start gap-2.5 sm:col-span-1">
              <Lock className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
              <div>
                <p className="text-sm font-semibold text-white">India &amp; UAE</p>
                <p className="text-xs text-slate-400">Low-latency cloud nodes</p>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Stack Status Preview Card */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-5 shadow-2xl shadow-black/40 backdrop-blur">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4 text-emerald-400" />
                <span className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-wider text-slate-300">
                  Stack Telemetry Preview
                </span>
              </div>
              <div
                className="inline-flex rounded-lg bg-slate-950 p-1 text-xs"
                role="tablist"
                aria-label="Compare stack telemetry"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={previewMode === "managed"}
                  onClick={() => setPreviewMode("managed")}
                  className={`rounded-md px-2.5 py-1 font-semibold transition-colors ${
                    previewMode === "managed"
                      ? "bg-emerald-500 text-slate-950"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  MDCHub Cloud
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={previewMode === "diy"}
                  onClick={() => setPreviewMode("diy")}
                  className={`rounded-md px-2.5 py-1 font-semibold transition-colors ${
                    previewMode === "diy"
                      ? "bg-rose-500 text-white"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  DIY VPS
                </button>
              </div>
            </div>

            <div className="mt-4 space-y-2.5">
              {rows.map((item) => (
                <div
                  key={item.label}
                  className={`flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 transition-colors ${
                    item.ok
                      ? "border-emerald-500/20 bg-emerald-500/5"
                      : "border-rose-500/25 bg-rose-500/10"
                  }`}
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-200">
                      {item.label}
                    </p>
                    <p
                      className={`truncate font-[family-name:var(--font-mono)] text-[11px] ${
                        item.ok ? "text-emerald-300" : "text-rose-300"
                      }`}
                    >
                      {item.status}
                    </p>
                  </div>
                  {item.ok ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                  ) : (
                    <AlertTriangle className="h-4 w-4 shrink-0 text-rose-400" />
                  )}
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-between rounded-xl bg-slate-950/80 px-3.5 py-2.5 text-xs text-slate-400">
              <span className="flex items-center gap-1.5">
                <Activity
                  className={`h-3.5 w-3.5 ${
                    previewMode === "managed" ? "text-emerald-400" : "text-rose-400"
                  }`}
                />
                {previewMode === "managed"
                  ? "24/7 Frappe NOC Monitoring Active"
                  : "Unmonitored · Manual SSH Troubleshooting"}
              </span>
              <span className="font-[family-name:var(--font-mono)] text-[11px] text-slate-500">
                IN / AE
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
