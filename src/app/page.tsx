import React from "react";
import Link from "next/link";
import {
  Calculator,
  CalendarCheck2,
  ClipboardCheck,
  Sparkles,
  ArrowRight,
  Zap,
  ShieldCheck,
  BookOpen,
} from "lucide-react";
import { UNIVERSITIES } from "@/lib/universities";
import { QuickHeroCalc } from "@/components/QuickHeroCalc";
import { AdSlot } from "@/components/AdSlot";
import { AffiliateResources } from "@/components/AffiliateResources";
import { FaqAccordion } from "@/components/FaqAccordion";

const HOME_FAQS = [
  {
    question: "Why do Indian universities have different CGPA to percentage formulas?",
    answer:
      "Each university sets its own academic regulations under UGC guidelines. Anna University, SRM, VIT, and VTU 2021/2022 schemes use direct multiplication (CGPA × 10). JNTUH R18/R22 subtracts 0.5 first ((CGPA − 0.5) × 10), while older VTU 2018 and several JNTUK batches subtract 0.75 ((CGPA − 0.75) × 10).",
  },
  {
    question: "How is 'How many classes can I skip?' calculated accurately?",
    answer:
      "If your current attendance is above the threshold T (75% or 85%), the maximum consecutive classes you can skip is floor(A / T − N), where A is classes attended and N is total classes held. If you're below T, the number of consecutive classes you must attend is ceil((T × N − A) / (1 − T)).",
  },
  {
    question: "Is my academic data uploaded or stored on any server?",
    answer:
      "No. CampusCalc runs 100% inside your browser. Your subjects, grades, attendance logs, and semester cards are stored only in your device's localStorage and never leave your phone or laptop.",
  },
  {
    question: "Can I use CampusCalc results for placements and higher-study applications?",
    answer:
      "CampusCalc implements published university formulas for quick reference. For official applications (campus placements, GATE, CAT, or WES), always double-check the exact conversion formula printed on the reverse side of your university-issued marks card or CMM.",
  },
];

const TOOLS = [
  {
    href: "/cgpa-calculator",
    title: "SGPA / CGPA & % Converter",
    description:
      "Switch between Anna Univ, VTU, JNTU, SRM & VIT rules instantly. Calculate SGPA, reverse-convert %, and plan next semester's target.",
    badge: "Most Used",
    icon: Calculator,
    color: "bg-indigo-50 text-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-400",
  },
  {
    href: "/attendance-calculator",
    title: "“Can I Skip?” Attendance Tracker",
    description:
      "Auto-applies 75% (or VTU's strict 85%) target with condonation alerts. Track all semester subjects with one-tap +Present / +Absent.",
    badge: "Daily Tool",
    icon: CalendarCheck2,
    color: "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400",
  },
  {
    href: "/internal-marks-calculator",
    title: "Internal & Passing Marks Calculator",
    description:
      "Find exact minimum external marks needed to pass (and score 60/70/80/90). Includes JNTUH R22 14/40 gate & VIT CAT/DA/FAT breakdown.",
    badge: "Exam Saver",
    icon: ClipboardCheck,
    color: "bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400",
  },
  {
    href: "/semester-card",
    title: "Shareable Semester Card Studio",
    description:
      "Turn your SGPA, CGPA, and attendance into a crisp 1080×1080 or Instagram Story PNG card. Rendered locally with zero login.",
    badge: "Shareable",
    icon: Sparkles,
    color: "bg-rose-50 text-rose-600 dark:bg-rose-950/50 dark:text-rose-400",
  },
];

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQS.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero Section */}
      <section className="hero-grid-bg border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="mx-auto flex max-w-6xl flex-col items-center px-4 py-14 text-center sm:px-6 sm:py-20">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50/90 px-3.5 py-1 text-xs font-semibold text-indigo-700 dark:border-indigo-900 dark:bg-indigo-950/60 dark:text-indigo-300">
            <Zap className="h-3.5 w-3.5" />
            Built for Anna Univ · VTU · JNTU · SRM · VIT
          </div>

          <h1 className="mt-5 max-w-3xl text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.1] dark:text-white">
            Every engineering semester calculator,{" "}
            <span className="text-indigo-600 dark:text-indigo-400">
              accurate to your university.
            </span>
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            Convert CGPA to percentage using official regulations, know exactly how
            many classes you can skip, calculate external marks needed to pass, and
            export clean semester wrap-up cards.
          </p>

          <QuickHeroCalc />

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              No login · 100% private
            </span>
            <span className="inline-flex items-center gap-1.5">
              <BookOpen className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
              Verified 2021–2026 regulations
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Zap className="h-4 w-4 text-amber-500" />
              Instant client-side math
            </span>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <AdSlot format="leaderboard" className="mb-12" />

        {/* 4 Tools Bento Grid */}
        <section aria-labelledby="tools-heading">
          <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                Core Toolkit
              </span>
              <h2
                id="tools-heading"
                className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white"
              >
                Four fast tools students use every semester
              </h2>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {TOOLS.map((tool) => {
              const Icon = tool.icon;
              return (
                <Link
                  key={tool.href}
                  href={tool.href}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:border-indigo-300 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-800"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl ${tool.color}`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                        {tool.badge}
                      </span>
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                      {tool.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {tool.description}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                    Open Tool
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* University Directory Cards */}
        <section className="mt-16" aria-labelledby="universities-heading">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              University Guides &amp; Rules
            </span>
            <h2
              id="universities-heading"
              className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white"
            >
              Dedicated calculators by university
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
              Open your university&rsquo;s page for pre-configured calculators, official
              grade tables, internal/external passing rules, and attendance condonation
              guidelines.
            </p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {UNIVERSITIES.map((uni) => {
              const primaryReg = uni.regulations[0];
              return (
                <Link
                  key={uni.slug}
                  href={`/universities/${uni.slug}`}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all hover:border-slate-300 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700"
                >
                  <div
                    className="h-1.5 w-full"
                    style={{ backgroundColor: uni.accentHex }}
                  />
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                          {uni.shortName}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {uni.location}
                        </p>
                      </div>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-bold ${uni.accentBadgeClass}`}
                      >
                        {primaryReg.cgpaFormulaLabel}
                      </span>
                    </div>

                    <ul className="mt-4 space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                      {uni.highlights.slice(0, 3).map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <span
                            className="h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ backgroundColor: uni.accentHex }}
                          />
                          {item}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-semibold text-indigo-600 dark:border-slate-800 dark:text-indigo-400">
                      <span>Open {uni.shortName} Hub</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* SEO Comparison Table */}
        <section className="mt-16" aria-labelledby="comparison-heading">
          <h2
            id="comparison-heading"
            className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white"
          >
            Official Rules Comparison: Anna Univ vs VTU vs JNTU vs SRM vs VIT
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Quick reference across India&rsquo;s five largest engineering university
            systems.
          </p>

          <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:bg-slate-800/70 dark:text-slate-400">
                <tr>
                  <th className="px-5 py-3.5">University</th>
                  <th className="px-4 py-3.5">CGPA → % Formula</th>
                  <th className="px-4 py-3.5">Internal : External</th>
                  <th className="px-4 py-3.5">Min Internal</th>
                  <th className="px-4 py-3.5">Overall Pass</th>
                  <th className="px-4 py-3.5">Min Attendance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {UNIVERSITIES.map((uni) => {
                  const r = uni.regulations[0];
                  return (
                    <tr
                      key={uni.slug}
                      className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
                    >
                      <td className="px-5 py-3.5 font-bold text-slate-900 dark:text-white">
                        <Link
                          href={`/universities/${uni.slug}`}
                          className="inline-flex items-center gap-2 hover:text-indigo-600 dark:hover:text-indigo-400"
                        >
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: uni.accentHex }}
                          />
                          {uni.shortName}
                        </Link>
                      </td>
                      <td className="px-4 py-3.5 font-mono text-xs font-semibold text-slate-800 dark:text-slate-200">
                        {r.cgpaFormulaLabel}
                      </td>
                      <td className="px-4 py-3.5 font-mono text-xs text-slate-600 dark:text-slate-300">
                        {r.internalMax} : {r.externalMax}
                      </td>
                      <td className="px-4 py-3.5 font-mono text-xs text-slate-600 dark:text-slate-300">
                        {r.minInternal > 0
                          ? `${r.minInternal}/${r.internalMax}`
                          : "None"}
                      </td>
                      <td className="px-4 py-3.5 font-mono text-xs font-semibold text-slate-800 dark:text-slate-200">
                        {r.minTotal}/100
                      </td>
                      <td className="px-4 py-3.5 font-mono text-xs font-semibold text-slate-800 dark:text-slate-200">
                        {uni.attendanceMin}%{" "}
                        <span className="font-normal text-slate-500">
                          (cond. {uni.attendanceCondonationMin}%)
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <AdSlot format="inline" className="mt-12" />

        <AffiliateResources />

        <FaqAccordion faqs={HOME_FAQS} title="Common Questions" />
      </div>
    </>
  );
}
