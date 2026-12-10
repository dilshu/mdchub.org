import { Mail, MessageCircle, Server } from "lucide-react";
import { getWhatsAppUrl, SITE_CONFIG } from "@/data/hostingContent";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-slate-400">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#" className="inline-flex items-center gap-2.5 text-white">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-sky-600">
                <Server className="h-5 w-5 text-white" />
              </span>
              <span className="font-[family-name:var(--font-jakarta)] text-lg font-bold">
                {SITE_CONFIG.brandName}
                <span className="text-emerald-400"> Cloud</span>
              </span>
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
              Managed ERPNext &amp; Frappe Cloud Hosting by{" "}
              <a
                href={SITE_CONFIG.domainUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-slate-200 underline decoration-emerald-500/50 underline-offset-4 hover:text-emerald-400"
              >
                {SITE_CONFIG.domain}
              </a>
              . Purpose-built for reliability, speed, and zero DevOps stress
              across India and the UAE.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Quick Links
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href="#pain-points" className="hover:text-emerald-400">
                  Self-Hosting Risks
                </a>
              </li>
              <li>
                <a href="#solutions" className="hover:text-emerald-400">
                  How MDCHub Solves It
                </a>
              </li>
              <li>
                <a href="#architecture" className="hover:text-emerald-400">
                  Cloud Architecture
                </a>
              </li>
              <li>
                <a href="#migration" className="hover:text-emerald-400">
                  Zero-Downtime Migration
                </a>
              </li>
              <li>
                <a href="#quote" className="hover:text-emerald-400">
                  Request Custom Quote
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Contact &amp; Cloud Regions
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp: {SITE_CONFIG.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-2 text-slate-300 hover:text-white"
                >
                  <Mail className="h-4 w-4 text-sky-400" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </li>
              <li className="pt-1 text-xs text-slate-500">
                Regions: India (Mumbai, Bengaluru) · UAE (Dubai, Abu Dhabi)
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            &copy; {year} {SITE_CONFIG.brandName} ({SITE_CONFIG.domain}). All
            rights reserved.
          </p>
          <p>
            ERPNext &amp; Frappe are trademarks of Frappe Technologies Pvt. Ltd.
          </p>
        </div>
      </div>
    </footer>
  );
}
