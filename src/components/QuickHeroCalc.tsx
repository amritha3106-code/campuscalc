"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Calculator, CalendarCheck2, Sparkles } from "lucide-react";
import { useAppContext } from "./AppProvider";
import { UniversitySwitcher } from "./UniversitySwitcher";
import { RegulationSelector } from "./RegulationSelector";
import { cgpaToPercentage, getClassificationLabel } from "@/lib/calculations";

export function QuickHeroCalc() {
  const { university, regulationId, setRegulationId } = useAppContext();
  const [cgpa, setCgpa] = useState<number>(8.25);

  const regulation =
    university.regulations.find((r) => r.id === regulationId) ??
    university.regulations[0];

  const pct = cgpaToPercentage(cgpa, regulation.cgpaOffset);
  const cls = getClassificationLabel(pct);

  return (
    <div className="mt-8 w-full max-w-3xl">
      <UniversitySwitcher />

      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div
          className="h-1 w-full transition-colors duration-300"
          style={{ backgroundColor: university.accentHex }}
        />
        <div className="p-5 sm:p-7">
          <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-2">
                <span
                  className="inline-flex h-2 w-2 rounded-full"
                  style={{ backgroundColor: university.accentHex }}
                />
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Instant Preview · {university.name}
                </span>
              </div>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Formula:{" "}
                <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                  {regulation.cgpaFormulaLabel}
                </span>{" "}
                · Min Attendance:{" "}
                <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                  {university.attendanceMin}%
                </span>
              </p>
            </div>
            <RegulationSelector
              university={university}
              regulationId={regulation.id}
              onChange={setRegulationId}
            />
          </div>

          <div className="mt-6 grid items-center gap-6 sm:grid-cols-12">
            <div className="sm:col-span-7">
              <div className="flex items-baseline justify-between">
                <label
                  htmlFor="hero-cgpa-input"
                  className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400"
                >
                  Enter CGPA (0 – 10)
                </label>
                <input
                  id="hero-cgpa-input"
                  type="number"
                  min={0}
                  max={10}
                  step={0.01}
                  value={cgpa}
                  onChange={(e) => {
                    const v = parseFloat(e.target.value);
                    setCgpa(Number.isNaN(v) ? 0 : Math.max(0, Math.min(10, v)));
                  }}
                  className="w-24 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-right font-mono text-lg font-bold text-slate-900 tabular-nums focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>
              <input
                type="range"
                min={0}
                max={10}
                step={0.01}
                value={cgpa}
                onChange={(e) => setCgpa(parseFloat(e.target.value))}
                aria-label="CGPA slider"
                className="campus-slider mt-3 w-full"
                style={{ "--slider-accent": university.accentHex } as React.CSSProperties}
              />
              <div className="mt-2 flex justify-between font-mono text-[11px] text-slate-400">
                <span>0.0</span>
                <span>5.0 (Pass)</span>
                <span>7.5</span>
                <span>10.0</span>
              </div>
            </div>

            <div className="flex flex-col items-start justify-center rounded-xl border border-slate-100 bg-slate-50 p-4 sm:col-span-5 sm:items-end dark:border-slate-800 dark:bg-slate-800/50">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Equivalent Percentage
              </span>
              <span
                className="mt-1 font-mono text-4xl font-bold tracking-tight tabular-nums"
                style={{ color: university.accentHex }}
              >
                {pct.toFixed(2)}%
              </span>
              <span
                className={`mt-1.5 inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                  cls.tone === "emerald"
                    ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
                    : cls.tone === "indigo"
                      ? "bg-indigo-100 text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300"
                      : cls.tone === "amber"
                        ? "bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300"
                        : "bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300"
                }`}
              >
                {cls.label}
              </span>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-4 dark:border-slate-800">
            <Link
              href="/cgpa-calculator"
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
            >
              <Calculator className="h-3.5 w-3.5" />
              Full SGPA Calculator
            </Link>
            <Link
              href="/attendance-calculator"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <CalendarCheck2 className="h-3.5 w-3.5" />
              Can I Skip? ({university.attendanceMin}%)
            </Link>
            <Link
              href="/semester-card"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Make Sem Card
            </Link>
            <Link
              href={`/universities/${university.slug}`}
              className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
            >
              {university.shortName} Rules
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
