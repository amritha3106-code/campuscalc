import React from "react";
import { Laptop, BookOpen, Trophy, ExternalLink } from "lucide-react";

const STUDENT_PICKS = [
  {
    category: "Coding Laptops",
    title: "Best Student Laptops Under ₹55,000",
    description:
      "Curated picks with 16GB RAM, Ryzen 5 / i5 H-series, and 8+ hr battery for CSE, ECE, and hackathon builds.",
    cta: "Compare Picks",
    href: "#affiliate-laptops",
    tag: "Affiliate Guide",
    icon: Laptop,
    accent: "text-blue-600 bg-blue-50 dark:bg-blue-950/50 dark:text-blue-400",
  },
  {
    category: "Placements & DSA",
    title: "Structured DSA + System Design Prep",
    description:
      "Roadmaps and top-rated courses tailored for product-based campus placements and summer internships.",
    cta: "View Roadmap",
    href: "#affiliate-courses",
    tag: "Popular in Sem 5–7",
    icon: BookOpen,
    accent: "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 dark:text-emerald-400",
  },
  {
    category: "Exam Prep",
    title: "GATE 2027 & Semester PYQ Packs",
    description:
      "Topic-wise previous year question banks, formula handbooks, and affordable mock test series.",
    cta: "Explore Prep",
    href: "#affiliate-gate",
    tag: "Save 30%",
    icon: Trophy,
    accent: "text-amber-600 bg-amber-50 dark:bg-amber-950/50 dark:text-amber-400",
  },
];

export function AffiliateResources() {
  return (
    <section className="mt-16" aria-labelledby="student-picks-heading">
      <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            Student Picks · Sponsored &amp; Affiliate
          </span>
          <h2
            id="student-picks-heading"
            className="mt-1 text-2xl font-bold tracking-tight text-slate-900 dark:text-white"
          >
            Gear, courses &amp; exam prep worth bookmarking
          </h2>
        </div>
        <span className="text-xs text-slate-500 dark:text-slate-400">
          Disclosure: Links may earn a small commission at zero extra cost.
        </span>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {STUDENT_PICKS.map((pick) => {
          const Icon = pick.icon;
          return (
            <div
              key={pick.title}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition-all hover:border-indigo-300 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-800"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${pick.accent}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    {pick.tag}
                  </span>
                </div>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  {pick.category}
                </p>
                <h3 className="mt-1 text-base font-bold text-slate-900 dark:text-white">
                  {pick.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {pick.description}
                </p>
              </div>
              <a
                href={pick.href}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 group-hover:underline dark:text-indigo-400"
              >
                {pick.cta}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          );
        })}
      </div>
    </section>
  );
}
