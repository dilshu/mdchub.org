"use client";

import { useEffect, useState, FormEvent } from "react";
import {
  CheckCircle2,
  Mail,
  MessageCircle,
  Send,
  ShieldCheck,
} from "lucide-react";
import { getWhatsAppUrl, SITE_CONFIG } from "@/data/hostingContent";

interface QuoteFormSectionProps {
  selectedTier: string;
}

interface FormState {
  name: string;
  company: string;
  email: string;
  phone: string;
  region: string;
  setupType: string;
  usersRange: string;
  customApps: string;
  tier: string;
  notes: string;
}

const INITIAL_FORM: FormState = {
  name: "",
  company: "",
  email: "",
  phone: "",
  region: "UAE (Dubai / Abu Dhabi)",
  setupType: "Migrating from Self-Hosted VPS / Server",
  usersRange: "16–50 Users",
  customApps: "Not Sure / Need Advice",
  tier: "Not Sure — Recommend Best Fit",
  notes: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function QuoteFormSection({ selectedTier }: QuoteFormSectionProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [error, setError] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);

  useEffect(() => {
    if (selectedTier) {
      setForm((prev) => ({ ...prev, tier: selectedTier }));
    }
  }, [selectedTier]);

  const buildSummaryText = (data: FormState) => {
    return [
      "Hi MDCHub Cloud Team, I would like a Custom ERPNext Hosting Quote:",
      `• Name: ${data.name}`,
      data.company ? `• Company: ${data.company}` : "",
      `• Work Email: ${data.email}`,
      `• WhatsApp / Phone: ${data.phone}`,
      `• Region: ${data.region}`,
      `• Current Setup: ${data.setupType}`,
      `• Users: ${data.usersRange}`,
      `• Preferred Tier: ${data.tier}`,
      `• Custom Apps: ${data.customApps}`,
      data.notes ? `• Notes: ${data.notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");
  };

  const buildMailtoUrl = (data: FormState) => {
    const subject = `Custom ERPNext Hosting Quote — ${data.company || data.name}`;
    const body = buildSummaryText(data);
    return `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
      setError("Please fill in your name, work email, and WhatsApp/phone number.");
      return;
    }

    if (!EMAIL_PATTERN.test(form.email.trim())) {
      setError("Please provide a valid work email address.");
      return;
    }

    const cleanedForm: FormState = {
      ...form,
      name: form.name.trim(),
      company: form.company.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      notes: form.notes.trim(),
    };

    setSubmittedData(cleanedForm);

    // Open WhatsApp with pre-filled details directly on user submit
    const waUrl = getWhatsAppUrl(buildSummaryText(cleanedForm));
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="quote"
      className="bg-slate-950 bg-cloud-grid py-20 text-white sm:py-24"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left column: Value & Direct Contact */}
        <div className="lg:col-span-5">
          <span className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-300">
            Free Consultation &amp; Custom Quote
          </span>
          <h2 className="mt-4 font-[family-name:var(--font-jakarta)] text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Let&apos;s Size Your Ideal ERPNext Cloud Setup
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Tell us a little about your team and current setup. Our infrastructure
            engineers will review your workload and reply with a tailored quote
            plus a free migration or architecture plan—no pushy sales calls.
          </p>

          <div className="mt-8 space-y-4">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-2xl border border-emerald-500/35 bg-emerald-500/10 p-5 transition-colors hover:border-emerald-400 hover:bg-emerald-500/20"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500 text-slate-950">
                  <MessageCircle className="h-6 w-6" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                    Fastest Response · WhatsApp
                  </p>
                  <p className="mt-0.5 font-[family-name:var(--font-jakarta)] text-lg font-bold text-white">
                    {SITE_CONFIG.whatsappDisplay}
                  </p>
                </div>
              </div>
              <span className="text-xs font-semibold text-emerald-300">
                Chat Now →
              </span>
            </a>

            <a
              href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
                "Custom ERPNext Cloud Hosting Inquiry"
              )}`}
              className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900/90 p-5 transition-colors hover:border-slate-700 hover:bg-slate-900"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-800 text-sky-400">
                  <Mail className="h-6 w-6" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Email Architecture Team
                  </p>
                  <p className="mt-0.5 font-[family-name:var(--font-jakarta)] text-lg font-bold text-white">
                    {SITE_CONFIG.email}
                  </p>
                </div>
              </div>
              <span className="text-xs font-semibold text-sky-400">
                Email Us →
              </span>
            </a>
          </div>

          <div className="mt-8 flex items-start gap-3 rounded-xl border border-slate-800 bg-slate-900/60 p-4 text-xs leading-relaxed text-slate-400">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
            <span>
              Available for <strong className="text-slate-200">India</strong>{" "}
              (Mumbai/Bengaluru) and{" "}
              <strong className="text-slate-200">UAE</strong> (Dubai/Abu Dhabi)
              cloud regions. NDA-friendly migration reviews available on request.
            </span>
          </div>
        </div>

        {/* Right column: Quote & Demo Form */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-slate-800 bg-white p-6 text-slate-900 shadow-2xl sm:p-8">
            {submittedData ? (
              <div className="py-8 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="mt-4 font-[family-name:var(--font-jakarta)] text-2xl font-extrabold text-slate-900">
                  Quote Summary Ready for WhatsApp
                </h3>
                <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-slate-600">
                  Thank you, <strong>{submittedData.name}</strong>. Your{" "}
                  <strong>{submittedData.region}</strong> hosting details have
                  been prepared. Use the button below if WhatsApp did not open
                  automatically, or send via email.
                </p>

                <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                  <a
                    href={getWhatsAppUrl(buildSummaryText(submittedData))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-emerald-400"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Open WhatsApp with Summary</span>
                  </a>
                  <a
                    href={buildMailtoUrl(submittedData)}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Send via Email</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedData(null);
                      setForm(INITIAL_FORM);
                    }}
                    className="inline-flex items-center justify-center rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    Edit Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div>
                  <h3 className="font-[family-name:var(--font-jakarta)] text-xl font-extrabold text-slate-900">
                    Request Demo or Custom Hosting Quote
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Fill in your workload details to send directly to our team
                    on WhatsApp or Email.
                  </p>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700"
                  >
                    {error}
                  </div>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="quote-name"
                      className="block text-xs font-bold uppercase tracking-wide text-slate-700"
                    >
                      Full Name *
                    </label>
                    <input
                      id="quote-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      placeholder="e.g. Rajesh Nair"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="quote-company"
                      className="block text-xs font-bold uppercase tracking-wide text-slate-700"
                    >
                      Company Name
                    </label>
                    <input
                      id="quote-company"
                      type="text"
                      value={form.company}
                      onChange={(e) =>
                        setForm({ ...form, company: e.target.value })
                      }
                      placeholder="e.g. Crescent Trading LLC"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="quote-email"
                      className="block text-xs font-bold uppercase tracking-wide text-slate-700"
                    >
                      Work Email *
                    </label>
                    <input
                      id="quote-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      placeholder="you@company.com"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="quote-phone"
                      className="block text-xs font-bold uppercase tracking-wide text-slate-700"
                    >
                      WhatsApp / Phone Number *
                    </label>
                    <input
                      id="quote-phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                      placeholder="+971 5X XXX XXXX / +91 9XXXXXXXXX"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="quote-region"
                      className="block text-xs font-bold uppercase tracking-wide text-slate-700"
                    >
                      Preferred Server Region
                    </label>
                    <select
                      id="quote-region"
                      value={form.region}
                      onChange={(e) =>
                        setForm({ ...form, region: e.target.value })
                      }
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20"
                    >
                      <option value="UAE (Dubai / Abu Dhabi)">
                        UAE (Dubai / Abu Dhabi)
                      </option>
                      <option value="India (Mumbai / Bengaluru)">
                        India (Mumbai / Bengaluru)
                      </option>
                      <option value="Both India & UAE / Multi-Region">
                        Both India &amp; UAE / Multi-Region
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="quote-setup"
                      className="block text-xs font-bold uppercase tracking-wide text-slate-700"
                    >
                      Current ERPNext Status
                    </label>
                    <select
                      id="quote-setup"
                      value={form.setupType}
                      onChange={(e) =>
                        setForm({ ...form, setupType: e.target.value })
                      }
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20"
                    >
                      <option value="Migrating from Self-Hosted VPS / Server">
                        Migrating from Self-Hosted VPS / Server
                      </option>
                      <option value="New ERPNext Deployment">
                        New ERPNext Deployment
                      </option>
                      <option value="Moving from Another Cloud Provider">
                        Moving from Another Cloud Provider
                      </option>
                    </select>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="quote-users"
                      className="block text-xs font-bold uppercase tracking-wide text-slate-700"
                    >
                      Active Users
                    </label>
                    <select
                      id="quote-users"
                      value={form.usersRange}
                      onChange={(e) =>
                        setForm({ ...form, usersRange: e.target.value })
                      }
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20"
                    >
                      <option value="1–15 Users">1–15 Users</option>
                      <option value="16–50 Users">16–50 Users</option>
                      <option value="51–150 Users">51–150 Users</option>
                      <option value="150+ Users">150+ Users</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="quote-apps"
                      className="block text-xs font-bold uppercase tracking-wide text-slate-700"
                    >
                      Custom Frappe Apps?
                    </label>
                    <select
                      id="quote-apps"
                      value={form.customApps}
                      onChange={(e) =>
                        setForm({ ...form, customApps: e.target.value })
                      }
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20"
                    >
                      <option value="Not Sure / Need Advice">
                        Not Sure / Need Advice
                      </option>
                      <option value="Yes — Custom Apps Used">
                        Yes — Custom Apps Used
                      </option>
                      <option value="No — Standard ERPNext">
                        No — Standard ERPNext
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="quote-tier"
                      className="block text-xs font-bold uppercase tracking-wide text-slate-700"
                    >
                      Hosting Tier
                    </label>
                    <select
                      id="quote-tier"
                      value={form.tier}
                      onChange={(e) =>
                        setForm({ ...form, tier: e.target.value })
                      }
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20"
                    >
                      <option value="Not Sure — Recommend Best Fit">
                        Recommend Best Fit
                      </option>
                      <option value="Growth Cloud">Growth Cloud</option>
                      <option value="Business Dedicated">
                        Business Dedicated
                      </option>
                      <option value="Enterprise Private Cluster">
                        Enterprise Private Cluster
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="quote-notes"
                    className="block text-xs font-bold uppercase tracking-wide text-slate-700"
                  >
                    Pain Points or Project Notes
                  </label>
                  <textarea
                    id="quote-notes"
                    rows={3}
                    value={form.notes}
                    onChange={(e) =>
                      setForm({ ...form, notes: e.target.value })
                    }
                    placeholder="Tell us about slow reports, current ERPNext version (v14/v15), backup needs, or demo goals..."
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>

                <div className="flex flex-col gap-3 pt-1 sm:flex-row">
                  <button
                    type="submit"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-bold text-slate-950 transition-all hover:bg-emerald-400"
                  >
                    <Send className="h-4 w-4" />
                    <span>Request Quote on WhatsApp</span>
                  </button>

                  <a
                    href={buildMailtoUrl(form)}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-5 py-3.5 text-sm font-bold text-slate-800 transition-colors hover:bg-slate-100"
                  >
                    <Mail className="h-4 w-4 text-sky-600" />
                    <span>Email Quote Request</span>
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
