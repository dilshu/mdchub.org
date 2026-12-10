export const SITE_CONFIG = {
  brandName: "MDCHub",
  productName: "MDCHub Cloud",
  domain: "mdchub.org",
  domainUrl: "https://mdchub.org",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "971551618462",
  whatsappDisplay: "+971 55 161 8462",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "info@mdchub.org",
  regions: [
    {
      name: "India Cloud Region",
      locations: "Mumbai & Bengaluru",
      latencyNote: "Sub-20ms across India for GST billing, multi-branch retail & manufacturing",
      flag: "IN",
    },
    {
      name: "UAE Cloud Region",
      locations: "Dubai & Abu Dhabi",
      latencyNote: "Low-latency GCC edge with regional data residency for UAE VAT & trading firms",
      flag: "AE",
    },
  ],
};

export function getWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    "Hi MDCHub Team, I would like to discuss Managed ERPNext Cloud Hosting and request a custom quote.";
  const text = encodeURIComponent(customMessage || defaultMsg);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${text}`;
}

export interface PainPoint {
  id: string;
  tag: string;
  title: string;
  businessImpact: string;
  description: string;
  technicalCause: string;
}

export const PAIN_POINTS: PainPoint[] = [
  {
    id: "bench-conflicts",
    tag: "Hidden Downtime",
    title: "Fragile Frappe Bench & Dependency Breaks",
    businessImpact: "Sudden outages right after routine maintenance",
    description:
      "A single routine server patch or Python/Node package mismatch can bring down Supervisor, Nginx, or wkhtmltopdf—stopping your entire team from generating invoices.",
    technicalCause: "bench update conflicts · Python/Node drift · broken Supervisor workers",
  },
  {
    id: "upgrade-fear",
    tag: "Stuck on Old Versions",
    title: "Risky Version Upgrades (v14 → v15 / v16)",
    businessImpact: "Fear of upgrading locks out new features & security fixes",
    description:
      "Running a major ERPNext schema migration directly on your live server often fails midway due to custom field conflicts, leaving accounting and inventory frozen for hours.",
    technicalCause: "Unstaged DB schema patches · custom app incompatibility",
  },
  {
    id: "backup-illusion",
    tag: "Silent Data Risk",
    title: "Unverified Backups That Fail When Needed Most",
    businessImpact: "Discovered missing files only during an actual emergency",
    description:
      "Many self-hosted cron scripts back up the SQL database but forget private attachments—or save corrupted archives on the exact same failing disk.",
    technicalCause: "Single-server snapshots · missing private/files · zero restore testing",
  },
  {
    id: "slow-performance",
    tag: "Operational Drag",
    title: "Sluggish Reports & Frozen Background Jobs",
    businessImpact: "Staff wait 30+ seconds for stock ledgers, POS & PDF prints",
    description:
      "Default VPS configurations under-allocate MariaDB memory and queue workers, causing heavy month-end financial reports to choke daily billing.",
    technicalCause: "Untuned innodb_buffer_pool · starved RQ short/long workers",
  },
  {
    id: "security-exposure",
    tag: "Compliance Exposure",
    title: "Exposed Ports, Unpatched OS & Expired SSL",
    businessImpact: "Financial, payroll, and customer records left vulnerable",
    description:
      "Without strict firewalling, automated CVE patching, and monitored SSL renewals, a self-managed VPS quickly becomes an easy target for automated bots and ransomware.",
    technicalCause: "Public SSH/DB ports · expired Certbot cron · unisolated services",
  },
  {
    id: "generic-support",
    tag: "2 AM Panic",
    title: "Generic VPS Support Doesn't Know ERPNext",
    businessImpact: "Hours of lost revenue waiting on costly DevOps freelancers",
    description:
      "When your site shows 'Internal Server Error' or 'Sorry! We will be back soon', standard cloud hosts only check if the VM boots—they cannot debug Frappe logs.",
    technicalCause: "Dead scheduler · Redis eviction · MariaDB lock waits",
  },
];

export interface ComparisonRow {
  topic: string;
  selfHosted: string;
  mdcManaged: string;
}

export interface ComparisonCategory {
  id: string;
  label: string;
  summary: string;
  rows: ComparisonRow[];
}

export const COMPARISON_CATEGORIES: ComparisonCategory[] = [
  {
    id: "upgrades",
    label: "Upgrades & Stability",
    summary: "Never risk your live accounting or POS during an ERPNext update.",
    rows: [
      {
        topic: "ERPNext & Frappe Updates",
        selfHosted: "Run directly on production via SSH; one bad patch breaks login or print formats.",
        mdcManaged: "Tested on an isolated Staging Clone of your data first, then rolled out with zero downtime.",
      },
      {
        topic: "Custom App Deployments",
        selfHosted: "Manual git pull & bench build often causes asset bundling errors for users.",
        mdcManaged: "Managed Git deployment pipeline with pre-compiled assets and instant rollback points.",
      },
      {
        topic: "OS & Runtime Patching",
        selfHosted: "Manual Ubuntu/Python upgrades frequently break virtualenv dependencies.",
        mdcManaged: "Containerized, reproducible Frappe runtime images patched safely without dependency drift.",
      },
    ],
  },
  {
    id: "backups",
    label: "Backups & Recovery",
    summary: "Sleep peacefully knowing every invoice, attachment, and ledger entry is recoverable.",
    rows: [
      {
        topic: "Backup Coverage",
        selfHosted: "Often DB-only scripts; public/private file attachments or site_config.json get missed.",
        mdcManaged: "Complete atomic snapshots: MariaDB + public files + private files + site configs.",
      },
      {
        topic: "Storage Isolation",
        selfHosted: "Stored on the same VPS disk—if the server dies or gets encrypted, backups vanish too.",
        mdcManaged: "3-2-1 encrypted off-site object storage isolated from your compute nodes.",
      },
      {
        topic: "Restore Confidence",
        selfHosted: "Untested .sql.gz files that may fail halfway during an emergency restore.",
        mdcManaged: "Automated integrity checks & periodic test-restores with fast point-in-time recovery.",
      },
    ],
  },
  {
    id: "performance",
    label: "Speed & Scaling",
    summary: "Keep checkout counters, warehouses, and finance dashboards fast—even at month-end.",
    rows: [
      {
        topic: "Database & Cache Tuning",
        selfHosted: "Out-of-the-box MariaDB & Redis defaults choke under concurrent multi-branch traffic.",
        mdcManaged: "Workload-tuned MariaDB buffer pools plus dedicated Redis Cache & Redis Queue instances.",
      },
      {
        topic: "Background Job Isolation",
        selfHosted: "One bulk email or large Excel export freezes PDF generation for everyone else.",
        mdcManaged: "Dedicated Gunicorn web workers plus separate short, default, and long RQ workers.",
      },
      {
        topic: "Regional Latency",
        selfHosted: "Often hosted on cheap distant servers causing sluggish UI round-trips.",
        mdcManaged: "Low-latency India (Mumbai/Bengaluru) & UAE (Dubai/Abu Dhabi) cloud regions.",
      },
    ],
  },
  {
    id: "security",
    label: "Security & Support",
    summary: "Enterprise perimeter defense backed by engineers who actually speak Frappe & ERPNext.",
    rows: [
      {
        topic: "Network & SSL Hardening",
        selfHosted: "Manual Nginx/Certbot setup with risk of expired SSL or exposed database ports.",
        mdcManaged: "Private VPC database isolation, Web Application Firewall (WAF), DDoS protection & Auto-SSL.",
      },
      {
        topic: "Proactive Monitoring",
        selfHosted: "You only find out ERPNext is down when angry staff call you.",
        mdcManaged: "24/7 Frappe-aware health probes monitoring web response, scheduler heartbeat, queue depth & disk.",
      },
      {
        topic: "Who Fixes Issues",
        selfHosted: "Generic VPS support tells you 'server is online' and leaves you to hire freelancers.",
        mdcManaged: "Direct WhatsApp & ticket escalation to MDCHub ERPNext infrastructure engineers.",
      },
    ],
  },
];

export interface ArchitectureLayer {
  step: string;
  name: string;
  role: string;
  details: string[];
}

export const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    step: "01",
    name: "Edge Shield & Automated SSL",
    role: "First line of defense before traffic touches ERPNext",
    details: [
      "TLS 1.3 encryption with automated zero-expiry SSL",
      "WAF rate-limiting & brute-force login protection",
      "Static asset caching for snappy Desk & Portal loads",
    ],
  },
  {
    step: "02",
    name: "Isolated Frappe App Compute",
    role: "Dedicated web & background worker separation",
    details: [
      "Dedicated Gunicorn threads for active user sessions",
      "Isolated short, long & default RQ workers for PDFs/emails",
      "Full support for custom Frappe apps & print formats",
    ],
  },
  {
    step: "03",
    name: "Tuned MariaDB + Dual Redis",
    role: "Private high-speed data & queue engine",
    details: [
      "Zero public internet exposure (private subnet only)",
      "InnoDB tuned specifically for ERPNext Stock & GL ledgers",
      "Separated Redis Cache & Redis Queue to prevent eviction crashes",
    ],
  },
  {
    step: "04",
    name: "Encrypted Off-Site Backup Vault",
    role: "Disaster-proof continuity across India & UAE",
    details: [
      "Automated daily/hourly DB + public/private file snapshots",
      "Immutable off-site retention with checksum verification",
      "One-click staging clone creation for safe testing",
    ],
  },
];

export interface DeploymentTier {
  id: string;
  name: string;
  tagline: string;
  idealFor: string;
  highlighted?: boolean;
  specs: string[];
  ctaLabel: string;
}

export const DEPLOYMENT_TIERS: DeploymentTier[] = [
  {
    id: "growth",
    name: "Growth Cloud",
    tagline: "Reliable managed start for growing teams leaving shared or DIY VPS setups.",
    idealFor: "5 – 25 Active Users",
    specs: [
      "Managed Frappe & ERPNext stack in India or UAE",
      "Automated daily off-site DB & file backups (14-day retention)",
      "Managed SSL, WAF protection & 24/7 uptime monitoring",
      "Safe sandbox-tested minor version updates",
      "Support for custom print formats & standard integrations",
      "WhatsApp & Email engineering support",
    ],
    ctaLabel: "Request Custom Quote",
  },
  {
    id: "business",
    name: "Business Dedicated",
    tagline: "High-performance isolated compute built for multi-branch operations & custom apps.",
    idealFor: "25 – 100+ Active Users",
    highlighted: true,
    specs: [
      "Dedicated CPU, RAM & isolated Gunicorn/RQ workers",
      "Included Staging Sandbox environment for UAT & custom apps",
      "Hourly incremental + daily full off-site backups (30-day retention)",
      "Tuned MariaDB & Dual Redis for heavy POS & inventory loads",
      "Zero-downtime guided migration from your current host",
      "Priority WhatsApp & direct engineer escalation SLA",
    ],
    ctaLabel: "Request Custom Quote",
  },
  {
    id: "enterprise",
    name: "Enterprise Private Cluster",
    tagline: "Custom multi-node or private-cloud architecture for high-compliance workloads.",
    idealFor: "100+ Users / Multi-Company",
    specs: [
      "Dedicated Private VPC / Multi-site or Multi-tenant cluster",
      "High-Availability database & failover architecture options",
      "Custom CI/CD pipeline for your internal Frappe dev team",
      "Custom backup retention (90–365 days) & compliance reporting",
      "Quarterly performance & MariaDB query optimization audit",
      "24/7 dedicated NOC & architecture advisor",
    ],
    ctaLabel: "Request Custom Quote",
  },
];

export interface MigrationStep {
  number: string;
  title: string;
  duration: string;
  description: string;
  deliverable: string;
}

export const MIGRATION_STEPS: MigrationStep[] = [
  {
    number: "01",
    title: "Free Infrastructure & Bench Audit",
    duration: "Day 1",
    description:
      "Share your current ERPNext version, database size, custom apps, and active user count. We inspect bottlenecks and size your ideal India or UAE environment.",
    deliverable: "Tailored architecture proposal & custom quote",
  },
  {
    number: "02",
    title: "Parallel Staging Dry-Run",
    duration: "Days 2–3",
    description:
      "Without touching your live server, we clone your database, files, and custom apps onto MDCHub Cloud so your team can test logins, reports, and PDFs.",
    deliverable: "Verified staging URL signed off by your team",
  },
  {
    number: "03",
    title: "Zero-Downtime Off-Hours Cutover",
    duration: "Scheduled Window",
    description:
      "During your chosen low-traffic window, we run a final incremental sync, switch DNS + SSL seamlessly, and monitor live traffic closely.",
    deliverable: "Live on MDCHub Cloud with zero lost invoices",
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: "Why doesn't MDCHub show fixed one-size-fits-all hosting prices?",
    answer:
      "Two 25-user ERPNext companies can have completely different workloads—a trading company with heavy POS transactions, custom Frappe apps, and large PDF archives needs different RAM/worker sizing than a service firm. Custom quoting ensures you never overpay for unused capacity or suffer under-provisioned servers.",
  },
  {
    question: "Do we keep 100% ownership of our ERPNext database and files?",
    answer:
      "Yes, always. There is zero vendor lock-in. Your MariaDB database dumps, public/private attachments, and custom Frappe app repositories remain strictly yours—and you can request a full export anytime.",
  },
  {
    question: "Can you host our custom Frappe apps, custom print formats, and integrations?",
    answer:
      "Absolutely. Unlike restrictive SaaS tiers that block custom code, MDCHub Cloud supports your custom Git-hosted Frappe apps, India GST / UAE E-Invoicing integrations, biometric attendance sync, and custom Jinja/WeasyPrint templates.",
  },
  {
    question: "We already self-host on AWS / DigitalOcean / Contabo / an office server. Can you migrate us safely?",
    answer:
      "Yes. Our engineers handle the entire migration end-to-end—including older ERPNext versions, messy bench setups, and large attachment folders. We validate everything on a staging URL before switching your domain.",
  },
  {
    question: "How do you prevent updates from breaking our live ERPNext site?",
    answer:
      "We never run blind updates on your production site. Every Frappe/ERPNext patch or version upgrade is first tested on a staging clone with your real database schema and custom apps, and applied only after verification.",
  },
  {
    question: "Which server locations do you offer, and why India & UAE?",
    answer:
      "We run dedicated cloud regions in India (Mumbai & Bengaluru) and the UAE (Dubai & Abu Dhabi). Hosting close to your offices and warehouses delivers noticeably faster screen loads, instant barcode/POS responsiveness, and regional data residency.",
  },
];
