import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mdchub.org"),
  title: "MDCHub Cloud | Managed ERPNext Hosting Without DevOps Headaches",
  description:
    "Enterprise Managed ERPNext & Frappe Cloud Hosting by mdchub.org across India and UAE. Zero-downtime updates, verified backups, tuned MariaDB/Redis, and 24/7 ERPNext specialists.",
  keywords: [
    "Managed ERPNext Hosting",
    "ERPNext Cloud Hosting India",
    "ERPNext Cloud Hosting UAE",
    "Frappe Hosting",
    "MDCHub Cloud",
    "ERPNext Migration",
  ],
  openGraph: {
    title: "MDCHub Cloud | Managed ERPNext Hosting Built for Reliability",
    description:
      "Eliminate self-hosted ERPNext server crashes, failed bench updates, and backup risks. Custom-tailored cloud hosting in India & UAE.",
    url: "https://mdchub.org",
    siteName: "MDCHub Cloud",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased selection:bg-emerald-500/20 selection:text-emerald-900">
        {children}
      </body>
    </html>
  );
}
