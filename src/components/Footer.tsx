import React from "react";
import Link from "next/link";
import { GraduationCap } from "lucide-react";
import { UNIVERSITIES } from "@/lib/universities";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
                <GraduationCap className="h-4 w-4" />
              </div>
              <span className="text-base font-bold text-slate-900 dark:text-white">
                Campus<span className="text-indigo-600 dark:text-indigo-400">Calc</span>
              </span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
              Fast, accurate, privacy-first academic calculators built for Indian
              engineering students. All data stays locally in your browser.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-100">
              Calculators
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link href="/cgpa-calculator" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  SGPA / CGPA to Percentage
                </Link>
              </li>
              <li>
                <Link href="/attendance-calculator" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  Attendance &ldquo;Can I Skip?&rdquo;
                </Link>
              </li>
              <li>
                <Link href="/internal-marks-calculator" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  Internal &amp; Passing Marks
                </Link>
              </li>
              <li>
                <Link href="/semester-card" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  Shareable Semester Card
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-100">
              Universities
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              {UNIVERSITIES.map((uni) => (
                <li key={uni.slug}>
                  <Link
                    href={`/universities/${uni.slug}`}
                    className="hover:text-indigo-600 dark:hover:text-indigo-400"
                  >
                    {uni.shortName} Rules &amp; Calculator
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-100">
              Site &amp; Legal
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link href="/about" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  About CampusCalc
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  Academic Disclaimer
                </Link>
              </li>
              <li>
                <Link href="/sitemap.xml" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  Sitemap
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center dark:border-slate-800 dark:text-slate-400">
          <p>
            © {new Date().getFullYear()} CampusCalc. Formulas are based on published
            university academic regulations; always confirm official values on your
            CMM or marks card.
          </p>
          <p className="font-mono text-[11px]">Zero login · Local storage only</p>
        </div>
      </div>
    </footer>
  );
}
