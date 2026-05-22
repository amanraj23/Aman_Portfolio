import Image from "next/image";
import {
  ArrowRight,
  BarChart3,
  BadgeCheck,
  Binary,
  BrainCircuit,
  BriefcaseBusiness,
  Database,
  FileText,
  Globe,
  Globe2,
  LineChart,
  Mail,
  MapPin,
  Phone,
  Target,
  TrendingUp,
} from "lucide-react";

import { ContactForm } from "@/components/portfolio/contact-form";

function WhatsAppLogo({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M19.05 4.94A9.9 9.9 0 0 0 12.02 2C6.53 2 2.06 6.46 2.06 11.95c0 1.75.46 3.45 1.32 4.95L2 22l5.26-1.37a9.95 9.95 0 0 0 4.76 1.21h.01c5.49 0 9.95-4.47 9.95-9.96a9.9 9.9 0 0 0-2.93-6.94Zm-7.03 15.22h-.01a8.3 8.3 0 0 1-4.23-1.16l-.3-.18-3.12.81.83-3.03-.2-.31a8.27 8.27 0 0 1-1.28-4.34c0-4.58 3.73-8.31 8.32-8.31 2.22 0 4.3.86 5.86 2.42a8.24 8.24 0 0 1 2.43 5.9c0 4.58-3.73 8.3-8.3 8.3Zm4.56-6.23c-.25-.13-1.48-.73-1.71-.81-.23-.08-.39-.13-.56.12-.17.25-.64.81-.79.98-.14.17-.29.19-.54.06-.25-.13-1.05-.39-2-1.25-.74-.66-1.24-1.48-1.38-1.73-.14-.25-.02-.38.1-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.86-.2-.48-.41-.41-.56-.42h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.09 0 1.23.9 2.42 1.02 2.59.13.17 1.77 2.7 4.29 3.79.6.26 1.07.42 1.43.54.6.19 1.15.16 1.58.1.48-.07 1.48-.6 1.69-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.16-.48-.29Z" />
    </svg>
  );
}

const heroHighlights = [
  "Turning Data Into Revenue Growth",
  "Optimizing Leads with Analytics",
  "Driving Business Decisions with Insights",
];

const metricCards = [
  { label: "Leads Processed", value: "50K+", icon: Database },
  { label: "Revenue Opportunities Identified", value: "200K+", icon: LineChart },
  { label: "Ad Impressions Analyzed", value: "100K+", icon: Globe },
  { label: "Forecast Accuracy", value: "85%", icon: BrainCircuit },
];

const recruiterSnapshot = [
  {
    title: "Best-Fit Roles",
    value: "Data Analyst, BI Analyst, Business Analyst",
    detail: "Strong fit for analytics, reporting, KPI, growth, and insight-led decision roles.",
    icon: BadgeCheck,
  },
  {
    title: "Business Impact",
    value: "$200K+ surfaced in revenue opportunities",
    detail: "Work has directly supported opportunity discovery, revenue visibility, and funnel decisions.",
    icon: TrendingUp,
  },
  {
    title: "Core Stack",
    value: "SQL, Python, Power BI, Tableau",
    detail: "Hands-on with data analysis, dashboards, reporting, forecasting, and stakeholder communication.",
    icon: FileText,
  },
  {
    title: "Strength Zone",
    value: "Lead quality, KPI reporting, and funnel analysis",
    detail: "Comfortable translating raw performance data into actions teams can use quickly.",
    icon: Target,
  },
];

const skills = [
  {
    group: "Data Analysis",
    accent: "from-sky-400 to-indigo-500",
    items: [
      { label: "Python (Pandas, NumPy, Scikit-learn)", level: 92 },
      { label: "SQL", level: 95 },
      { label: "Exploratory Data Analysis", level: 94 },
    ],
  },
  {
    group: "Business Intelligence & Reporting",
    accent: "from-cyan-400 to-blue-500",
    items: [
      { label: "Power BI", level: 94 },
      { label: "Tableau", level: 90 },
      { label: "Matplotlib", level: 86 },
      { label: "KPI Dashboard Development", level: 93 },
    ],
  },
  {
    group: "Business Analysis",
    accent: "from-violet-400 to-fuchsia-500",
    items: [
      { label: "Forecasting", level: 88 },
      { label: "Statistical Analysis", level: 89 },
      { label: "Stakeholder Reporting", level: 91 },
      { label: "Requirement & Performance Analysis", level: 88 },
    ],
  },
  {
    group: "Marketing Analytics",
    accent: "from-blue-400 to-purple-500",
    items: [
      { label: "Lead Funnel Optimization", level: 91 },
      { label: "Meta Ads", level: 84 },
      { label: "Google Analytics", level: 87 },
      { label: "A/B Testing", level: 86 },
    ],
  },
];

const experiences = [
  {
    company: "Growthera Ventures Pvt Ltd",
    role: "Data Analyst",
    period: "Jul 2025 - Present",
    bullets: [
      "Built data pipelines processing 50K+ leads per month across acquisition channels.",
      "Improved data accuracy by 35% through validation workflows and reporting hygiene.",
      "Built dashboards that surfaced $200K+ in revenue opportunities for sales teams.",
      "Improved CTR by 18% and reduced CPL by 25% with performance-led campaign analysis.",
    ],
  },
  {
    company: "Enego Services Pvt Ltd",
    role: "Data Analyst",
    period: "Apr 2025 - Jul 2025",
    bullets: [
      "Analyzed 500K+ records to uncover retention, quality, and funnel performance signals.",
      "Improved customer segmentation by 30% with sharper behavioral grouping logic.",
    ],
  },
  {
    company: "Shelf Merch",
    role: "Data Analyst",
    period: "Jul 2023 - Apr 2025",
    bullets: [
      "Increased revenue by 15% through product, pricing, and performance analytics.",
      "Lifted conversion by 12% by mapping drop-off points and testing corrective actions.",
    ],
  },
  {
    company: "Celebal Technologies",
    role: "Data Analyst Intern",
    period: "May 2023 - Jul 2023",
    bullets: [
      "Supported analytics initiatives with dashboarding, data prep, and business reporting.",
    ],
  },
];

const projects = [
  {
    title: "Lead Scoring Model",
    metric: "82% accuracy",
    description:
      "Built a lead propensity model combining historical funnel behavior, source quality, and demographic features to help teams prioritize higher-intent prospects.",
    tags: ["Predictive Modeling", "Python", "Scikit-learn", "Sales Ops"],
  },
  {
    title: "Marketing Analytics Dashboard",
    metric: "5+ channels tracked",
    description:
      "Designed a cross-channel performance dashboard for ROI monitoring, conversion quality, and budget efficiency across paid, organic, and referral funnels.",
    tags: ["Power BI", "Meta Ads", "Google Analytics", "Attribution"],
  },
  {
    title: "Lead Pipeline Performance Dashboard",
    metric: "50K+ leads / month",
    description:
      "Created an executive dashboard to track lead intake, source quality, funnel movement, and revenue potential for sales and growth stakeholders.",
    tags: ["Power BI", "KPI Reporting", "Lead Funnel", "Revenue Analysis"],
  },
  {
    title: "Revenue Opportunity Intelligence Tracker",
    metric: "$200K+ opportunities surfaced",
    description:
      "Built a reporting layer that flagged high-value opportunities, pipeline blockers, and conversion gaps to support faster business decisions.",
    tags: ["Business Analysis", "SQL", "Dashboards", "Decision Support"],
  },
  {
    title: "Customer Segmentation Analysis",
    metric: "30% segmentation improvement",
    description:
      "Analyzed large customer datasets to refine audience grouping, improve targeting quality, and support more effective campaign and retention strategy.",
    tags: ["Segmentation", "EDA", "SQL", "Marketing Analytics"],
  },
  {
    title: "Sales Forecasting & KPI Reporting Suite",
    metric: "85% forecast accuracy",
    description:
      "Structured forecasting outputs and KPI reports for trend visibility, business reviews, and performance planning across teams.",
    tags: ["Forecasting", "Business Intelligence", "Stakeholder Reporting", "Python"],
  },
];

const certifications = [
  {
    title: "Data Analysis MOOC Certificate",
    area: "Data Analytics",
    href: "/certificates/data-analysis-mooc-certificate.pdf",
  },
  {
    title: "Celebal Data Analyst Program",
    area: "Data Analyst Training",
    href: "/certificates/celebal-data-analyst-program.pdf",
  },
  {
    title: "SEO Certification",
    area: "Digital Marketing",
    href: "/certificates/seo-certification.pdf",
  },
  {
    title: "Celebal Internship Certificate",
    area: "Internship",
    href: "/certificates/celebal-internship-certificate.pdf",
  },
  {
    title: "Describe Cloud Computing",
    area: "Cloud Fundamentals",
    href: "/certificates/describe-cloud-computing.pdf",
  },
  {
    title: "Discover Data Analysis",
    area: "Data Analytics",
    href: "/certificates/discover-data-analysis.pdf",
  },
  {
    title: "Big Data Certificate",
    area: "Big Data",
    href: "/certificates/big-data-certificate.pdf",
  },
  {
    title: "Data Structures & Algorithms Certificate",
    area: "Programming Foundations",
    href: "/certificates/dsa-certificate.pdf",
  },
  {
    title: "SQL Basics Certificate",
    area: "SQL",
    href: "/certificates/sql-basics-certificate.pdf",
  },
  {
    title: "SQL Part 01 Certificate",
    area: "SQL",
    href: "/certificates/sql-part-01-certificate.pdf",
  },
];

const expertiseAreas = [
  "Meta Ads A/B Testing",
  "IVR System Optimization",
  "API Integration",
  "Funnel Analytics",
];

const webCapabilities = [
  "Responsive websites with premium UI systems",
  "Analytics dashboards and executive reporting portals",
  "Admin panels with KPI tracking and lead visibility",
  "Landing pages built to improve conversion quality",
];

const freelanceServices = [
  {
    title: "Website Development",
    description:
      "Business websites, landing pages, admin panels, and custom web experiences built to look premium and convert better.",
    items: ["Responsive frontend builds", "Business websites", "Dashboard interfaces"],
  },
  {
    title: "Meta Ads",
    description:
      "Performance-led campaign setup, audience strategy, creatives alignment, and lead generation funnels focused on lower CPL.",
    items: ["Lead generation campaigns", "Audience targeting", "Funnel optimization"],
  },
  {
    title: "WhatsApp API",
    description:
      "WhatsApp automation flows for inquiries, follow-ups, lead nurturing, and sales communication systems.",
    items: ["Lead follow-up flows", "Inquiry automation", "CRM-connected messaging"],
  },
  {
    title: "Email Marketing",
    description:
      "Email sequences, campaign planning, nurturing journeys, and structured outreach that keeps leads warm.",
    items: ["Email sequences", "Follow-up strategy", "Conversion-focused messaging"],
  },
  {
    title: "Flyers & Creatives",
    description:
      "Digital creatives, campaign visuals, flyers, and branded assets aligned with ad goals and business positioning.",
    items: ["Ad creatives", "Promotional flyers", "Brand-ready visual assets"],
  },
];

const freelanceProjects = [
  {
    title: "Jaguar Properties Platform",
    metric: "Website + HRM + CRM",
    description:
      "Delivered a business web ecosystem for Jaguar Properties with a branded website and connected HRM and CRM workflows to support operations and lead handling.",
    tags: ["Website Development", "CRM", "HRM", "Business Automation"],
  },
  {
    title: "Farsight Consultancy Website",
    metric: "Consultancy web presence",
    description:
      "Built a professional consultancy website focused on credibility, service clarity, and lead capture for Farsight Consultancy.",
    tags: ["Corporate Website", "Lead Capture", "UI/UX", "Responsive Design"],
  },
  {
    title: "Meta Ads Lead Generation",
    metric: "Campaign-led acquisition",
    description:
      "Planned and optimized Meta Ads campaigns for lead generation with sharper targeting, stronger creative direction, and funnel-aware follow-up.",
    tags: ["Meta Ads", "Performance Marketing", "Lead Generation", "Creative Strategy"],
  },
];

const freelanceProofPoints = [
  "Combines business analysis with execution, so strategy and delivery stay aligned.",
  "Can handle both the acquisition side and the system side of growth projects.",
  "Useful for founders and teams who want one partner across website, ads, automation, and creatives.",
];

const analystFocusAreas = [
  "SQL querying, data cleaning, ETL support, and dataset validation",
  "Power BI and Tableau dashboards for business and stakeholder reporting",
  "Forecasting, KPI tracking, trend analysis, and business performance reviews",
  "Lead quality analysis, funnel optimization, and revenue opportunity discovery",
];

const recruiterPriorityPoints = [
  "Open to Data Analyst, BI Analyst, and Business Analyst opportunities.",
  "Combines business understanding with hands-on dashboard and reporting execution.",
  "Comfortable presenting insights clearly to growth, sales, and leadership teams.",
];

const leadGrowthData = [7.8, 9.2, 10.8, 11.5, 13.2, 14.9];
const revenueTrendData = [62, 76, 81, 95, 109, 124];

function getExperienceBreakdown() {
  const start = new Date(2024, 2, 1);
  const now = new Date();
  const totalMonths =
    (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth());
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  return {
    exactLabel: `${years} Year${years === 1 ? "" : "s"} ${months} Month${months === 1 ? "" : "s"}`,
  };
}

function TrendLine() {
  const maxValue = Math.max(...leadGrowthData);
  const minValue = Math.min(...leadGrowthData);

  const points = leadGrowthData
    .map((value, index) => {
      const x = 24 + index * 70;
      const y = 176 - ((value - minValue) / (maxValue - minValue)) * 118;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <div className="mt-8 overflow-hidden rounded-[28px] border border-white/8 bg-white/[0.03] p-5">
      <svg
        viewBox="0 0 400 200"
        className="h-[260px] w-full"
        role="img"
        aria-label="Lead conversion trend chart"
      >
        <defs>
          <linearGradient id="lineGradient" x1="0%" x2="100%" y1="0%" y2="0%">
            <stop offset="0%" stopColor="#7dbbff" />
            <stop offset="100%" stopColor="#9a6bff" />
          </linearGradient>
        </defs>
        {[40, 80, 120, 160].map((y) => (
          <line
            key={y}
            x1="16"
            y1={y}
            x2="388"
            y2={y}
            stroke="rgba(156, 169, 211, 0.12)"
            strokeWidth="1"
          />
        ))}
        <polyline
          fill="rgba(125, 187, 255, 0.12)"
          points={`${points} 374,176 24,176`}
        />
        <polyline
          fill="none"
          points={points}
          stroke="url(#lineGradient)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {leadGrowthData.map((value, index) => {
          const x = 24 + index * 70;
          const y = 176 - ((value - minValue) / (maxValue - minValue)) * 118;

          return (
            <g key={`${value}-${index}`}>
              <circle cx={x} cy={y} r="5" fill="#9a6bff" stroke="#ffffff" strokeWidth="2" />
              <text x={x} y="192" textAnchor="middle" fill="#9ca9d3" fontSize="11">
                {`Q${index + 1}`}
              </text>
            </g>
          );
        })}
      </svg>
      <div className="grid gap-3 sm:grid-cols-3">
        {leadGrowthData.map((value, index) => (
          <div key={value} className="rounded-2xl border border-white/8 bg-[#0b1025] px-4 py-3">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-400">{`Q${index + 1}`}</p>
            <p className="mt-2 text-lg font-semibold text-white">{value}%</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function RevenueBars() {
  const maxValue = Math.max(...revenueTrendData);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

  return (
    <div className="mt-8 rounded-[28px] border border-white/8 bg-white/[0.03] p-5">
      <div className="flex h-[260px] items-end justify-between gap-3">
        {revenueTrendData.map((value, index) => (
          <div key={`${months[index]}-${value}`} className="flex flex-1 flex-col items-center gap-3">
            <div className="text-xs text-slate-300">{value}</div>
            <div className="bar-track flex h-full w-full items-end rounded-[20px] bg-white/[0.04] p-2">
              <div
                className="bar-fill w-full rounded-[14px] bg-gradient-to-t from-[#5b8cff] via-[#7d93ff] to-[#9a6bff]"
                style={{ height: `${Math.max((value / maxValue) * 100, 20)}%` }}
              />
            </div>
            <div className="text-xs uppercase tracking-[0.2em] text-slate-400">{months[index]}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PortfolioPage() {
  const experience = getExperienceBreakdown();

  return (
    <main className="relative overflow-hidden pb-28 text-white sm:pb-24">
      <div className="hero-orb one" />
      <div className="hero-orb two" />

      <header className="sticky top-0 z-40 border-b border-white/10 bg-[linear-gradient(90deg,rgba(8,11,26,0.92),rgba(15,18,39,0.88),rgba(25,20,40,0.88))] backdrop-blur-xl">
        <div className="section-shell flex flex-col gap-4 py-4 md:flex-row md:items-center md:justify-between">
          <a href="#top" className="flex items-center">
            <div>
              <p className="font-display header-cream-glow text-2xl font-semibold tracking-wide md:text-3xl">
                <span className="cream-gradient">Aman Raj</span>
              </p>
              <div className="mt-1 h-px w-28 bg-gradient-to-r from-[#f3dfc2] via-[#cfa46d]/60 to-transparent" />
              <p className="mt-2 text-sm uppercase tracking-[0.32em] text-slate-400 md:text-base">
                Data Analyst
              </p>
            </div>
          </a>
          <nav className="flex flex-wrap items-center gap-4 text-sm text-slate-300 md:justify-end md:text-base">
            {[
              ["About", "#about"],
              ["Experience", "#experience"],
              ["Freelance", "#freelance"],
              ["Projects", "#projects"],
              ["Certifications", "#certifications"],
              ["Contact", "#contact"],
            ].map(([label, href]) => (
              <a key={href} href={href} className="hover:text-[#fff5e8]">
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <a
        href="https://wa.me/919814906414"
        target="_blank"
        rel="noreferrer"
        aria-label="Open WhatsApp chat with Aman"
        className="fixed bottom-4 left-4 z-50 flex items-center justify-center rounded-full bg-[#25D366] p-3 text-white shadow-[0_22px_60px_rgba(37,211,102,0.32)] ring-1 ring-white/12 transition-transform duration-200 hover:-translate-y-1 hover:bg-[#22c55e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#bbf7d0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#06110b] sm:bottom-6 sm:left-6 sm:p-3.5"
      >
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 sm:h-12 sm:w-12">
          <WhatsAppLogo className="h-7 w-7 text-white sm:h-8 sm:w-8" />
        </span>
      </a>

      <section id="top" className="section-shell relative pt-16 md:pt-24">
        <div className="hero-grid items-start">
          <div className="space-y-7 fade-up">
            <div className="hero-badge inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-400/10 px-4 py-2 text-sm text-sky-100">
              <BarChart3 className="h-4 w-4" />
              Data Analyst | Business Analyst | Marketing Analytics Specialist
            </div>

            <div className="space-y-5">
              <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Bengaluru, India</p>
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-sm font-semibold text-emerald-100 shadow-[0_10px_26px_rgba(52,211,153,0.14)]">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_14px_rgba(74,222,128,0.8)]" />
                Open to Recruiter Conversations
              </div>
              <div className="flex flex-wrap gap-3 text-xs uppercase tracking-[0.22em] text-slate-300">
                {["SQL Analytics", "Power BI Reporting", "Forecasting", "Business Intelligence"].map(
                  (chip) => (
                    <span
                      key={chip}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2"
                    >
                      {chip}
                    </span>
                  ),
                )}
              </div>
              <h1 className="font-display max-w-4xl text-5xl font-semibold leading-[0.95] tracking-[-0.05em] md:text-7xl">
                Aman Raj
                <span className="mt-3 block text-gradient">
                  Data-backed growth for modern businesses
                </span>
              </h1>
              <div className="rounded-[28px] border border-white/8 bg-white/[0.03] px-5 py-4">
                <div className="hero-marquee">
                  <div className="hero-marquee-track">
                    {[...heroHighlights, ...heroHighlights].map((item, index) => (
                      <span key={`${item}-${index}`} className="hero-marquee-chip">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-3">
                <div className="inline-flex w-fit items-center rounded-2xl border border-sky-400/25 bg-gradient-to-r from-sky-500/15 to-violet-500/15 px-5 py-4 shadow-[0_12px_30px_rgba(91,140,255,0.14)]">
                  <p className="text-base font-semibold text-sky-50 md:text-lg">
                    Total Work Experience:
                    <span className="ml-2 text-gradient">{experience.exactLabel}</span>
                  </p>
                </div>
                <p className="max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
                  Experience in data analytics, business intelligence, and performance reporting
                  with a clear focus on measurable business outcomes.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  "50K+ monthly leads analyzed",
                  "$200K+ opportunities surfaced",
                  "85% forecasting accuracy",
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-semibold text-slate-100"
                  >
                    {item}
                  </div>
                ))}
              </div>
              <div className="flex flex-col gap-3 text-sm text-slate-400 sm:flex-row sm:items-center sm:gap-4">
                <span className="rounded-full border border-sky-400/20 bg-sky-400/10 px-4 py-2 text-sky-100">
                  Live calculation from March 2024
                </span>
                <span>Calculated live from March 2024 to the current viewing date.</span>
              </div>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sky-500 via-blue-500 to-violet-500 px-6 py-3 font-medium text-white shadow-[0_14px_40px_rgba(91,140,255,0.32)] hover:-translate-y-1"
              >
                Hire Aman
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="/aman-raj-resume.pdf"
                download
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-white/5 px-6 py-3 font-medium text-slate-100 hover:border-sky-300/40 hover:bg-white/10"
              >
                Download Resume
              </a>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {metricCards.map((metric, index) => {
                const Icon = metric.icon;

                return (
                  <article
                    key={metric.label}
                    className="metric-card glass-card fade-up rounded-3xl p-5"
                    style={{ animationDelay: `${index * 120}ms` }}
                  >
                    <div className="mb-4 inline-flex rounded-2xl bg-white/5 p-3 text-sky-200">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="text-3xl font-semibold tracking-tight text-white">
                      {metric.value}
                    </div>
                    <p className="mt-2 text-sm text-slate-300">{metric.label}</p>
                  </article>
                );
              })}
            </div>
          </div>

          <aside className="hero-panel border-gradient glass-card fade-up rounded-[32px] p-6 md:p-7">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Snapshot</p>
                <h2 className="font-display mt-2 text-2xl font-semibold">
                  Data Analyst &amp; Business Analyst
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  Transforming structured data into clear business decisions, performance
                  visibility, and measurable growth.
                </p>
              </div>
              <div className="rounded-2xl bg-gradient-to-br from-sky-500/20 to-violet-500/20 p-3 text-sky-100">
                <BriefcaseBusiness className="h-7 w-7" />
              </div>
            </div>

            <div className="profile-float mb-6 overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-sky-500/10 via-transparent to-violet-500/10 p-3">
              <div className="relative overflow-hidden rounded-[22px] border border-white/8 bg-[#0b1025]">
                <div className="absolute left-4 top-4 z-20 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#091022]/80 px-3 py-2 text-[11px] uppercase tracking-[0.18em] text-sky-100 backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_14px_rgba(74,222,128,0.8)]" />
                  Open to Analyst Roles
                </div>
                <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#060816] via-transparent to-transparent opacity-70" />
                <div className="pointer-events-none absolute inset-0 z-10 opacity-20 [background-image:linear-gradient(rgba(125,187,255,0.35)_1px,transparent_1px),linear-gradient(90deg,rgba(125,187,255,0.35)_1px,transparent_1px)] [background-size:28px_28px]" />
                <Image
                  src="/aman-profile-optimized.png"
                  alt="Aman Raj profile portrait"
                  width={1155}
                  height={1400}
                  priority
                  sizes="(max-width: 768px) 100vw, 420px"
                  className="h-[420px] w-full object-cover object-[center_16%] md:h-[450px]"
                />
              </div>
            </div>

            <div className="space-y-4">
              {[
                "Professional focus: Data analysis, business analysis, dashboard reporting, and decision support.",
                "Core toolkit: SQL, Python, Power BI, Tableau, forecasting, KPI design, and stakeholder reporting.",
                "Business value: Converts lead, revenue, and performance data into actionable growth insights.",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-4 text-sm leading-7 text-slate-200"
                >
                  {item}
                </div>
              ))}
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-sky-400/15 bg-sky-400/10 p-4">
                <p className="text-xs uppercase tracking-[0.28em] text-sky-100/80">Core focus</p>
                <p className="mt-2 text-sm leading-7 text-slate-100">
                  Data analysis, business intelligence, KPI reporting, and insight communication
                  for business and growth teams.
                </p>
              </div>
              <div className="rounded-2xl border border-violet-400/15 bg-violet-400/10 p-4">
                <p className="text-xs uppercase tracking-[0.28em] text-violet-100/80">
                  Professional Edge
                </p>
                <p className="mt-2 text-sm leading-7 text-slate-100">
                  Combines analytical problem-solving, business understanding, and performance
                  reporting with practical execution.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="section-shell pt-14 md:pt-16">
        <div className="fade-up rounded-[34px] border border-white/8 bg-[linear-gradient(180deg,rgba(13,18,40,0.94),rgba(7,11,24,0.82))] p-7 md:p-9">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="section-kicker">Recruiter Quick View</p>
              <h2 className="section-title mt-4 max-w-3xl">
                The most important information is easy to scan in under a minute.
              </h2>
            </div>
            <div className="rounded-2xl border border-emerald-400/15 bg-emerald-400/10 px-5 py-4 text-sm leading-7 text-emerald-50 md:max-w-sm">
              Ready for recruiter review, shortlisting, and first-round outreach.
            </div>
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-2 xl:grid-cols-4">
            {recruiterSnapshot.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="rounded-[28px] border border-white/8 bg-white/[0.04] p-5 shadow-[0_16px_45px_rgba(0,0,0,0.16)]"
                >
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-xs uppercase tracking-[0.28em] text-slate-400">{item.title}</p>
                    <div className="rounded-2xl bg-gradient-to-br from-sky-500/15 to-violet-500/15 p-3 text-sky-100">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                  <p className="mt-4 text-xl font-semibold leading-8 text-white">{item.value}</p>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{item.detail}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="about" className="section-shell pt-20 md:pt-22">
        <div className="fade-up rounded-[36px] border border-white/8 bg-white/[0.03] p-8 md:p-10">
          <p className="section-kicker">About</p>
          <div className="mt-4 grid gap-8 md:grid-cols-[1.2fr_0.8fr]">
            <div>
              <h2 className="section-title max-w-2xl">
                Turning complex datasets into action-ready business decisions.
              </h2>
              <p className="mt-6 max-w-3xl text-base leading-8 text-slate-300 md:text-lg">
                Data Analyst with 2+ years of experience turning complex datasets into actionable
                business insights. Expert in SQL, Python, Power BI, Tableau, ETL, KPI tracking,
                A/B testing, predictive modeling, and stakeholder reporting. Proven ability to
                optimize lead generation, forecast sales trends, and enable data-driven
                decision-making.
              </p>
              <div className="mt-8 grid gap-3">
                {recruiterPriorityPoints.map((point) => (
                  <div
                    key={point}
                    className="rounded-2xl border border-white/8 bg-white/[0.04] px-4 py-4 text-sm font-semibold leading-7 text-slate-100"
                  >
                    {point}
                  </div>
                ))}
              </div>
            </div>
            <div className="grid gap-4">
              {analystFocusAreas.map((item) => (
                <div
                  key={item}
                  className="glass-card rounded-3xl px-5 py-5 text-sm font-medium text-slate-100"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell pt-20 md:pt-22">
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="glass-card fade-up rounded-[32px] p-7 md:p-8">
            <p className="section-kicker">Skills</p>
            <h2 className="section-title mt-4">Data Analyst &amp; Business Analyst Skill Stack</h2>
            <div className="mt-8 space-y-8">
              {skills.map((group) => (
                <div key={group.group}>
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="font-display text-lg font-semibold">{group.group}</h3>
                    <span className="text-xs uppercase tracking-[0.3em] text-slate-400">
                      Specialized
                    </span>
                  </div>
                  <div className="space-y-4">
                    {group.items.map((skill) => (
                      <div key={skill.label}>
                        <div className="mb-2 flex items-center justify-between gap-4 text-sm text-slate-300">
                          <span>{skill.label}</span>
                          <span>{skill.level}%</span>
                        </div>
                        <div className="h-3 overflow-hidden rounded-full bg-white/8">
                          <div
                            className={`skill-fill h-full rounded-full bg-gradient-to-r ${group.accent}`}
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-6">
            <div className="glass-card fade-up rounded-[32px] p-7 md:p-8">
              <p className="section-kicker">Additional Expertise</p>
              <h2 className="section-title mt-4">Digital Marketing &amp; Lead Generation</h2>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {expertiseAreas.map((item) => (
                  <div
                    key={item}
                    className="rounded-3xl border border-white/8 bg-white/[0.03] p-5 text-sm text-slate-200"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card fade-up rounded-[32px] p-7 md:p-8">
              <p className="section-kicker">Additional Capability</p>
              <h2 className="section-title mt-4">Website &amp; Dashboard Development</h2>
              <div className="mt-8 space-y-4">
                {webCapabilities.map((item) => (
                  <div
                    key={item}
                    className="rounded-3xl border border-white/8 bg-white/[0.03] px-5 py-5 text-sm leading-7 text-slate-200"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="section-shell pt-20 md:pt-22">
        <div className="fade-up">
          <p className="section-kicker">Experience</p>
          <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <h2 className="section-title">Career Timeline</h2>
            <div className="inline-flex w-fit items-center rounded-full border border-sky-400/20 bg-sky-400/10 px-4 py-2 text-sm font-medium text-sky-100">
              Total Experience: {experience.exactLabel}
            </div>
          </div>
          <p className="mt-4 max-w-3xl text-base leading-8 text-slate-300">
            Experience is organized around measurable results so recruiters can quickly evaluate
            business impact, analytical depth, and progression across roles.
          </p>
          <div className="relative mt-10 pl-8">
            <div className="timeline-line" />
            <div className="space-y-6">
              {experiences.map((item) => (
                <article
                  key={`${item.company}-${item.period}`}
                  className="glass-card relative rounded-[30px] p-6 md:p-7"
                >
                  <div className="absolute left-[-1.93rem] top-8 h-4 w-4 rounded-full border-4 border-[#091022] bg-gradient-to-br from-sky-400 to-violet-500" />
                  <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                    <div>
                      <h3 className="font-display text-2xl font-semibold">{item.company}</h3>
                      <p className="mt-2 text-sky-200">{item.role}</p>
                    </div>
                    <div className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-slate-300">
                      {item.period}
                    </div>
                  </div>
                  <div className="mt-6 grid gap-3">
                    {item.bullets.map((bullet) => (
                      <div
                        key={bullet}
                        className="rounded-2xl border border-white/8 bg-white/[0.02] px-4 py-4 text-sm leading-7 text-slate-200"
                      >
                        {bullet}
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="freelance" className="section-shell pt-20 md:pt-22">
        <div className="fade-up">
          <div className="overflow-hidden rounded-[36px] border border-[#f3dfc2]/10 bg-[radial-gradient(circle_at_top_left,rgba(243,223,194,0.14),transparent_28%),linear-gradient(135deg,rgba(14,18,40,0.96),rgba(9,12,29,0.94),rgba(20,16,31,0.95))] p-7 md:p-10">
            <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="section-kicker text-[#f3dfc2]">Freelance</p>
                <h2 className="section-title mt-4 max-w-3xl">
                  A growth-focused freelance stack for brands that need more than just a website.
                </h2>
                <p className="mt-5 max-w-3xl text-base leading-8 text-slate-300">
                  This section highlights freelance work across website development, Meta Ads,
                  WhatsApp API, email marketing, and branded creatives so the portfolio is ready
                  to present as a service offering, not only as a resume.
                </p>
              </div>
              <div className="rounded-[28px] border border-[#f3dfc2]/15 bg-[#f3dfc2]/8 px-5 py-4 text-sm leading-7 text-[#fff5e8] md:max-w-sm">
                Best fit for businesses that want lead generation, automation, and a polished
                digital presence working together.
              </div>
            </div>

            <div className="mt-8 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="grid gap-5 md:grid-cols-2">
                {freelanceServices.map((service) => (
                  <article
                    key={service.title}
                    className="rounded-[28px] border border-white/8 bg-white/[0.04] p-6 shadow-[0_18px_50px_rgba(0,0,0,0.18)]"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="font-display text-xl font-semibold text-white">
                        {service.title}
                      </h3>
                      <span className="rounded-full border border-[#f3dfc2]/20 bg-[#f3dfc2]/10 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-[#fff5e8]">
                        Service
                      </span>
                    </div>
                    <p className="mt-4 text-sm leading-7 text-slate-300">
                      {service.description}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {service.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-xs uppercase tracking-[0.16em] text-slate-300"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>

              <aside className="glass-card rounded-[30px] p-6 md:p-7">
                <p className="text-sm uppercase tracking-[0.28em] text-[#f3dfc2]">
                  Why This Stands Out
                </p>
                <div className="mt-5 space-y-4">
                  {freelanceProofPoints.map((point) => (
                    <div
                      key={point}
                      className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-4 text-sm leading-7 text-slate-200"
                    >
                      {point}
                    </div>
                  ))}
                </div>
              </aside>
            </div>

            <div className="mt-8 grid gap-5 lg:grid-cols-3">
              {freelanceProjects.map((project) => (
                <article
                  key={project.title}
                  className="project-card relative overflow-hidden rounded-[30px] border border-white/8 bg-white/[0.04] p-6"
                >
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#f3dfc2] via-sky-300 to-violet-400 opacity-80" />
                  <h4 className="font-display text-xl font-semibold text-white">{project.title}</h4>
                  <p className="mt-2 text-sm text-[#f3dfc2]">{project.metric}</p>
                  <p className="mt-4 text-sm leading-7 text-slate-300">{project.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-xs uppercase tracking-[0.16em] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="section-shell pt-20 md:pt-22">
        <div className="fade-up">
          <p className="section-kicker">Projects</p>
          <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="section-title">Portfolio Highlights</h2>
              <p className="mt-4 max-w-3xl text-base leading-8 text-slate-300">
                Project highlights aligned to the work reflected in your resume, analytics
                experience, and business reporting profile.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/20 bg-sky-400/10 px-4 py-2 text-sm text-sky-100">
              <Binary className="h-4 w-4" />
              Analyst-focused case studies
            </div>
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.title}
                className="group project-card glass-card relative overflow-hidden rounded-[32px] p-7 transition-transform duration-300 hover:-translate-y-2"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-sky-400 via-cyan-300 to-violet-400 opacity-70" />
                <div className="pointer-events-none absolute right-[-30px] top-[-30px] h-24 w-24 rounded-full bg-sky-400/10 blur-2xl transition-transform duration-500 group-hover:scale-150" />
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-2xl font-semibold">{project.title}</h3>
                    <p className="mt-2 text-sky-200">{project.metric}</p>
                  </div>
                  <div className="rounded-2xl bg-gradient-to-br from-sky-500/15 to-violet-500/15 p-3 text-sky-100">
                    <BarChart3 className="h-5 w-5" />
                  </div>
                </div>
                <p className="mt-5 text-sm leading-7 text-slate-300">{project.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-xs uppercase tracking-[0.18em] text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell pt-20 md:pt-22">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="glass-card fade-up rounded-[32px] p-7 md:p-8">
            <p className="section-kicker">Lead Conversion Improvement</p>
            <h2 className="section-title mt-4 text-[2rem]">Funnel Efficiency Trend</h2>
            <TrendLine />
          </div>

          <div className="glass-card fade-up rounded-[32px] p-7 md:p-8">
            <p className="section-kicker">Revenue Growth Trend</p>
            <h2 className="section-title mt-4 text-[2rem]">Opportunity Uplift</h2>
            <RevenueBars />
          </div>
        </div>
      </section>

      <section id="certifications" className="section-shell pt-20 md:pt-22">
        <div className="glass-card fade-up rounded-[32px] p-7 md:p-8">
          <p className="section-kicker">Certifications</p>
          <h2 className="section-title mt-4">Continuous Learning That Supports Delivery</h2>
          <p className="mt-4 max-w-3xl text-base leading-8 text-slate-300">
            Verified certificate documents attached from your portfolio assets. The strongest
            relevance is in data analytics, SQL, business reporting, and supporting technical
            foundations.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((certificate) => (
              <a
                key={certificate.title}
                href={certificate.href}
                target="_blank"
                rel="noreferrer"
                className="group rounded-3xl border border-white/8 bg-white/[0.03] px-5 py-5 text-sm leading-7 text-slate-200 hover:border-sky-300/30 hover:bg-white/[0.05]"
              >
                <div className="mb-4 flex items-center justify-between gap-4">
                  <span className="rounded-full border border-sky-400/20 bg-sky-400/10 px-3 py-1 text-xs uppercase tracking-[0.22em] text-sky-100">
                    {certificate.area}
                  </span>
                  <span className="text-xs uppercase tracking-[0.2em] text-slate-400 transition-colors group-hover:text-sky-200">
                    View Certificate
                  </span>
                </div>
                <h3 className="font-display text-lg font-semibold text-white">
                  {certificate.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  Open the original certificate PDF from the portfolio.
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section-shell pt-20 md:pt-22">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="glass-card fade-up rounded-[32px] p-7 md:p-8">
            <p className="section-kicker">Contact</p>
            <h2 className="section-title mt-4">Let&apos;s Build Smarter Growth Systems</h2>
            <p className="mt-6 text-base leading-8 text-slate-300">
              Available for data analytics, business intelligence, dashboard development,
              marketing analytics, and insight-led growth projects.
            </p>
            <div className="mt-8 space-y-4">
              <a
                href="mailto:iamrajaman@gmail.com"
                className="flex items-center gap-4 rounded-3xl border border-white/10 bg-white/[0.03] px-5 py-4 text-slate-100 hover:border-sky-300/30"
              >
                <Mail className="h-5 w-5 text-sky-300" />
                <span className="font-medium">iamrajaman@gmail.com</span>
              </a>
              <a
                href="https://www.linkedin.com/in/iamrajaman/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 rounded-3xl border border-white/10 bg-white/[0.03] px-5 py-4 text-slate-100 hover:border-sky-300/30"
              >
                <Globe className="h-5 w-5 text-sky-300" />
                <span className="font-medium">linkedin.com/in/iamrajaman</span>
              </a>
              <a
                href="https://github.com/amanraj23"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 rounded-3xl border border-white/10 bg-white/[0.03] px-5 py-4 text-slate-100 hover:border-sky-300/30"
              >
                <Globe2 className="h-5 w-5 text-sky-300" />
                <span className="font-medium">github.com/amanraj23</span>
              </a>
              <a
                href="tel:+919814906414"
                className="flex items-center gap-4 rounded-3xl border border-white/10 bg-white/[0.03] px-5 py-4 text-slate-100 hover:border-sky-300/30"
              >
                <Phone className="h-5 w-5 text-sky-300" />
                <span className="font-medium">+91-9814906414</span>
              </a>
              <div className="flex items-center gap-4 rounded-3xl border border-white/10 bg-white/[0.03] px-5 py-4 text-slate-100">
                <MapPin className="h-5 w-5 text-sky-300" />
                <span className="font-medium">Bengaluru, India</span>
              </div>
            </div>
          </div>

          <div className="glass-card fade-up rounded-[32px] p-7 md:p-8">
            <p className="section-kicker">Message Aman</p>
            <h2 className="section-title mt-4">Quick Contact Form</h2>
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}
