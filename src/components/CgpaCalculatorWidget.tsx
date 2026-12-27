"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Plus,
  Trash2,
  RotateCcw,
  Sparkles,
  ArrowLeftRight,
  Copy,
  Check,
  TrendingUp,
} from "lucide-react";
import { useAppContext } from "./AppProvider";
import { UniversitySwitcher } from "./UniversitySwitcher";
import { RegulationSelector } from "./RegulationSelector";
import {
  calculateSgpa,
  cgpaToPercentage,
  getClassificationLabel,
  percentageToCgpa,
  SubjectRow,
} from "@/lib/calculations";
import {
  loadSemesters,
  loadSubjects,
  SavedSemester,
  saveSemesters,
  saveSubjects,
} from "@/lib/storage";
import { UNIVERSITY_MAP, UniversitySlug } from "@/lib/universities";

type TabMode = "convert" | "sgpa" | "cumulative";

function makeId() {
  return Math.random().toString(36).slice(2, 9);
}

export function CgpaCalculatorWidget({
  fixedUniversitySlug,
  hideSwitcher = false,
}: {
  fixedUniversitySlug?: UniversitySlug;
  hideSwitcher?: boolean;
}) {
  const ctx = useAppContext();
  const university = fixedUniversitySlug
    ? UNIVERSITY_MAP[fixedUniversitySlug]
    : ctx.university;
  const [localRegId, setLocalRegId] = useState(university.defaultRegulationId);
  const regulationId = fixedUniversitySlug ? localRegId : ctx.regulationId;
  const setRegulationId = fixedUniversitySlug ? setLocalRegId : ctx.setRegulationId;

  const regulation =
    university.regulations.find((r) => r.id === regulationId) ??
    university.regulations[0];

  const [tab, setTab] = useState<TabMode>("convert");
  const [reverseMode, setReverseMode] = useState(false);
  const [cgpaInput, setCgpaInput] = useState<number>(8.4);
  const [pctInput, setPctInput] = useState<number>(84);
  const [copied, setCopied] = useState(false);

  const [subjects, setSubjects] = useState<SubjectRow[]>([]);
  const [semesters, setSemesters] = useState<SavedSemester[]>([]);
  const [targetCgpa, setTargetCgpa] = useState<number>(8.5);
  const [nextSemCredits, setNextSemCredits] = useState<number>(22);

  useEffect(() => {
    const savedSubs = loadSubjects(university.slug);
    if (savedSubs && savedSubs.length > 0) {
      setSubjects(savedSubs);
    } else {
      setSubjects(
        university.sampleSubjects.map((s) => ({
          id: makeId(),
          name: s.name,
          credits: s.credits,
          grade: s.grade,
        }))
      );
    }

    const savedSems = loadSemesters(university.slug);
    if (savedSems && savedSems.length > 0) {
      setSemesters(savedSems);
    } else {
      setSemesters([
        { id: makeId(), label: "Sem 1", credits: 20, sgpa: 7.9 },
        { id: makeId(), label: "Sem 2", credits: 21, sgpa: 8.2 },
        { id: makeId(), label: "Sem 3", credits: 22, sgpa: 8.45 },
        { id: makeId(), label: "Sem 4", credits: 21, sgpa: 8.6 },
      ]);
    }
  }, [university.slug, university.sampleSubjects]);

  useEffect(() => {
    if (subjects.length > 0) {
      saveSubjects(university.slug, subjects);
    }
  }, [subjects, university.slug]);

  useEffect(() => {
    if (semesters.length > 0) {
      saveSemesters(university.slug, semesters);
    }
  }, [semesters, university.slug]);

  const convertedPct = cgpaToPercentage(cgpaInput, regulation.cgpaOffset);
  const convertedCgpa = percentageToCgpa(pctInput, regulation.cgpaOffset);
  const activePct = reverseMode ? pctInput : convertedPct;
  const activeCgpa = reverseMode ? convertedCgpa : cgpaInput;
  const cls = getClassificationLabel(activePct);

  const sgpaStats = useMemo(
    () => calculateSgpa(subjects, university),
    [subjects, university]
  );

  const cumulativeStats = useMemo(() => {
    let totalCred = 0;
    let totalWeighted = 0;
    for (const s of semesters) {
      const c = Number(s.credits) || 0;
      const g = Math.max(0, Math.min(10, Number(s.sgpa) || 0));
      totalCred += c;
      totalWeighted += c * g;
    }
    const cgpa = totalCred > 0 ? totalWeighted / totalCred : 0;
    const neededNextSgpa =
      nextSemCredits > 0
        ? (targetCgpa * (totalCred + nextSemCredits) - totalWeighted) /
          nextSemCredits
        : 0;
    return {
      cgpa,
      totalCred,
      totalWeighted,
      neededNextSgpa,
    };
  }, [semesters, targetCgpa, nextSemCredits]);

  const handleCopy = () => {
    const text = `${university.shortName} (${regulation.shortLabel}): ${activeCgpa.toFixed(
      2
    )} CGPA = ${activePct.toFixed(2)}% [${regulation.cgpaFormulaLabel}]`;
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const resetSubjects = () => {
    setSubjects(
      university.sampleSubjects.map((s) => ({
        id: makeId(),
        name: s.name,
        credits: s.credits,
        grade: s.grade,
      }))
    );
  };

  return (
    <div className="space-y-5">
      {!hideSwitcher && (
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-900">
          <UniversitySwitcher compact />
          <RegulationSelector
            university={university}
            regulationId={regulation.id}
            onChange={setRegulationId}
          />
        </div>
      )}

      {hideSwitcher && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Select Regulation / Scheme
          </span>
          <RegulationSelector
            university={university}
            regulationId={regulation.id}
            onChange={setRegulationId}
          />
        </div>
      )}

      {/* Main Card */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div
          className="h-1 w-full transition-colors"
          style={{ backgroundColor: university.accentHex }}
        />

        {/* Tabs */}
        <div className="flex overflow-x-auto border-b border-slate-200 px-4 pt-3 dark:border-slate-800">
          {[
            { id: "convert", label: "CGPA ↔ Percentage" },
            { id: "sgpa", label: "SGPA Calculator" },
            { id: "cumulative", label: "Cumulative CGPA Tracker" },
          ].map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id as TabMode)}
                className={`whitespace-nowrap border-b-2 px-4 py-2.5 text-sm font-semibold transition-colors ${
                  active
                    ? "border-slate-900 text-slate-900 dark:border-white dark:text-white"
                    : "border-transparent text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="p-5 sm:p-7">
          {/* TAB 1: CONVERTER */}
          {tab === "convert" && (
            <div className="grid gap-7 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-7">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {reverseMode ? "Percentage to CGPA" : "CGPA to Percentage"}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {university.shortName} · {regulation.label}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setReverseMode((v) => !v)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    <ArrowLeftRight className="h-3.5 w-3.5" />
                    Swap
                  </button>
                </div>

                {!reverseMode ? (
                  <div>
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="calc-cgpa"
                        className="text-sm font-medium text-slate-700 dark:text-slate-300"
                      >
                        Your CGPA / SGPA (0 – 10)
                      </label>
                      <input
                        id="calc-cgpa"
                        type="number"
                        min={0}
                        max={10}
                        step={0.01}
                        value={cgpaInput}
                        onChange={(e) => {
                          const v = parseFloat(e.target.value);
                          setCgpaInput(
                            Number.isNaN(v) ? 0 : Math.max(0, Math.min(10, v))
                          );
                        }}
                        className="w-28 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-right font-mono text-2xl font-bold text-slate-900 tabular-nums focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      />
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={10}
                      step={0.01}
                      value={cgpaInput}
                      onChange={(e) => setCgpaInput(parseFloat(e.target.value))}
                      className="campus-slider mt-4 w-full"
                      style={
                        { "--slider-accent": university.accentHex } as React.CSSProperties
                      }
                    />
                    <div className="mt-2 flex flex-wrap gap-2">
                      {[6.5, 7.0, 7.5, 8.0, 8.5, 9.0, 9.5].map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setCgpaInput(preset)}
                          className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-xs font-medium text-slate-600 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                        >
                          {preset.toFixed(1)}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="calc-pct"
                        className="text-sm font-medium text-slate-700 dark:text-slate-300"
                      >
                        Your Percentage (0 – 100%)
                      </label>
                      <input
                        id="calc-pct"
                        type="number"
                        min={0}
                        max={100}
                        step={0.1}
                        value={pctInput}
                        onChange={(e) => {
                          const v = parseFloat(e.target.value);
                          setPctInput(
                            Number.isNaN(v) ? 0 : Math.max(0, Math.min(100, v))
                          );
                        }}
                        className="w-28 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-right font-mono text-2xl font-bold text-slate-900 tabular-nums focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      />
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      step={0.1}
                      value={pctInput}
                      onChange={(e) => setPctInput(parseFloat(e.target.value))}
                      className="campus-slider mt-4 w-full"
                      style={
                        { "--slider-accent": university.accentHex } as React.CSSProperties
                      }
                    />
                  </div>
                )}

                {/* Formula Step Breakdown */}
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/50">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Formula Breakdown
                  </p>
                  <p className="mt-1.5 font-mono text-sm text-slate-900 dark:text-slate-100">
                    {!reverseMode ? (
                      regulation.cgpaOffset === 0 ? (
                        <>
                          {cgpaInput.toFixed(2)} × 10 ={" "}
                          <strong>{convertedPct.toFixed(2)}%</strong>
                        </>
                      ) : (
                        <>
                          ({cgpaInput.toFixed(2)} − {regulation.cgpaOffset}) × 10 ={" "}
                          <strong>{convertedPct.toFixed(2)}%</strong>
                        </>
                      )
                    ) : regulation.cgpaOffset === 0 ? (
                      <>
                        {pctInput.toFixed(1)} ÷ 10 ={" "}
                        <strong>{convertedCgpa.toFixed(2)} CGPA</strong>
                      </>
                    ) : (
                      <>
                        ({pctInput.toFixed(1)} ÷ 10) + {regulation.cgpaOffset} ={" "}
                        <strong>{convertedCgpa.toFixed(2)} CGPA</strong>
                      </>
                    )}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {regulation.note}
                  </p>
                </div>
              </div>

              {/* Result Panel */}
              <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/80 p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-800/40">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {reverseMode ? "Equivalent CGPA" : "Equivalent Percentage"}
                  </span>
                  <div
                    className="mt-2 font-mono text-5xl font-bold tracking-tight tabular-nums"
                    style={{ color: university.accentHex }}
                  >
                    {reverseMode
                      ? activeCgpa.toFixed(2)
                      : `${activePct.toFixed(2)}%`}
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
                        cls.tone === "emerald"
                          ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300"
                          : cls.tone === "indigo"
                            ? "bg-indigo-100 text-indigo-800 dark:bg-indigo-950/70 dark:text-indigo-300"
                            : cls.tone === "amber"
                              ? "bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300"
                              : "bg-rose-100 text-rose-800 dark:bg-rose-950/70 dark:text-rose-300"
                      }`}
                    >
                      {cls.label}
                    </span>
                    <span className="rounded-full bg-white px-2.5 py-1 text-xs font-medium text-slate-600 shadow-2xs dark:bg-slate-900 dark:text-slate-300">
                      Placement Cutoff: {activePct >= 60 ? "Eligible (≥60%)" : "Below 60%"}
                    </span>
                  </div>
                </div>

                <div className="mt-6 space-y-2 border-t border-slate-200 pt-4 dark:border-slate-700">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-white dark:text-slate-900"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-400" />
                        Copied Result
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        Copy for Resume / Form
                      </>
                    )}
                  </button>
                  <Link
                    href={`/semester-card?uni=${university.slug}&cgpa=${activeCgpa.toFixed(
                      2
                    )}&sgpa=${activeCgpa.toFixed(2)}`}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                  >
                    <Sparkles className="h-4 w-4" />
                    Generate Shareable Card
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: SGPA CALCULATOR */}
          {tab === "sgpa" && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {university.shortName} Semester GPA Calculator
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Grades follow official {university.shortName} 10-point scale.
                    Auto-saved in your browser.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={resetSubjects}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Load Sample
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSubjects((prev) => [
                        ...prev,
                        {
                          id: makeId(),
                          name: `Subject ${prev.length + 1}`,
                          credits: 3,
                          grade: university.grades[1].grade,
                        },
                      ])
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Subject
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:bg-slate-800/60 dark:text-slate-400">
                    <tr>
                      <th className="px-4 py-3">Subject Name</th>
                      <th className="w-28 px-3 py-3">Credits</th>
                      <th className="w-36 px-3 py-3">Grade</th>
                      <th className="w-24 px-3 py-3 text-right">Points</th>
                      <th className="w-12 px-3 py-3" aria-label="Remove" />
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                    {subjects.map((sub) => {
                      const gp =
                        university.grades.find((g) => g.grade === sub.grade)
                          ?.points ?? 0;
                      return (
                        <tr key={sub.id} className="bg-white dark:bg-slate-900">
                          <td className="px-4 py-2.5">
                            <input
                              type="text"
                              value={sub.name}
                              onChange={(e) =>
                                setSubjects((prev) =>
                                  prev.map((row) =>
                                    row.id === sub.id
                                      ? { ...row, name: e.target.value }
                                      : row
                                  )
                                )
                              }
                              className="w-full min-w-[160px] rounded-lg border border-transparent bg-transparent px-2 py-1 font-medium text-slate-900 hover:border-slate-200 focus:border-indigo-500 focus:bg-slate-50 focus:outline-none dark:text-slate-100 dark:hover:border-slate-700 dark:focus:bg-slate-800"
                            />
                          </td>
                          <td className="px-3 py-2.5">
                            <input
                              type="number"
                              min={0.5}
                              max={10}
                              step={0.5}
                              value={sub.credits}
                              onChange={(e) => {
                                const c = parseFloat(e.target.value);
                                setSubjects((prev) =>
                                  prev.map((row) =>
                                    row.id === sub.id
                                      ? { ...row, credits: Number.isNaN(c) ? 0 : c }
                                      : row
                                  )
                                );
                              }}
                              className="w-20 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-mono text-sm font-semibold text-slate-900 tabular-nums focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                            />
                          </td>
                          <td className="px-3 py-2.5">
                            <select
                              value={sub.grade}
                              onChange={(e) =>
                                setSubjects((prev) =>
                                  prev.map((row) =>
                                    row.id === sub.id
                                      ? { ...row, grade: e.target.value }
                                      : row
                                  )
                                )
                              }
                              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-sm font-semibold text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                            >
                              {university.grades.map((g) => (
                                <option key={g.grade} value={g.grade}>
                                  {g.grade} ({g.points})
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="px-3 py-2.5 text-right font-mono font-semibold text-slate-700 tabular-nums dark:text-slate-300">
                            {(gp * (Number(sub.credits) || 0)).toFixed(1)}
                          </td>
                          <td className="px-3 py-2.5 text-right">
                            <button
                              type="button"
                              aria-label={`Remove ${sub.name}`}
                              onClick={() =>
                                setSubjects((prev) =>
                                  prev.length > 1
                                    ? prev.filter((r) => r.id !== sub.id)
                                    : prev
                                )
                              }
                              className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/40"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Summary Footer */}
              <div className="grid gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:grid-cols-4 dark:border-slate-800 dark:bg-slate-800/40">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Your SGPA
                  </span>
                  <div
                    className="mt-1 font-mono text-3xl font-bold tabular-nums"
                    style={{ color: university.accentHex }}
                  >
                    {sgpaStats.sgpa.toFixed(2)}
                  </div>
                </div>
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Equivalent %
                  </span>
                  <div className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
                    {cgpaToPercentage(sgpaStats.sgpa, regulation.cgpaOffset).toFixed(2)}%
                  </div>
                </div>
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Credits Earned
                  </span>
                  <div className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
                    {sgpaStats.earnedCredits}/{sgpaStats.totalCredits}
                  </div>
                </div>
                <div className="flex items-center sm:justify-end">
                  <Link
                    href={`/semester-card?uni=${university.slug}&sgpa=${sgpaStats.sgpa.toFixed(
                      2
                    )}&cgpa=${cumulativeStats.cgpa.toFixed(2)}`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-800 sm:w-auto dark:bg-white dark:text-slate-900"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    Send to Sem Card
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: CUMULATIVE TRACKER */}
          {tab === "cumulative" && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    Cumulative CGPA &amp; Target Planner
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Track semester-by-semester progression and see the SGPA needed next
                    semester.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setSemesters((prev) => [
                      ...prev,
                      {
                        id: makeId(),
                        label: `Sem ${prev.length + 1}`,
                        credits: 22,
                        sgpa: 8.5,
                      },
                    ])
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Semester
                </button>
              </div>

              <div className="grid gap-6 lg:grid-cols-12">
                <div className="space-y-2.5 lg:col-span-7">
                  {semesters.map((sem) => (
                    <div
                      key={sem.id}
                      className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900"
                    >
                      <input
                        type="text"
                        value={sem.label}
                        onChange={(e) =>
                          setSemesters((prev) =>
                            prev.map((row) =>
                              row.id === sem.id
                                ? { ...row, label: e.target.value }
                                : row
                            )
                          )
                        }
                        className="w-24 rounded-lg border border-transparent bg-transparent px-2 py-1 text-sm font-semibold text-slate-900 hover:border-slate-200 focus:border-indigo-500 focus:outline-none dark:text-white"
                      />
                      <div className="flex items-center gap-1.5">
                        <span className="text-[11px] font-medium text-slate-400">
                          Credits
                        </span>
                        <input
                          type="number"
                          min={1}
                          max={40}
                          value={sem.credits}
                          onChange={(e) => {
                            const v = parseFloat(e.target.value);
                            setSemesters((prev) =>
                              prev.map((row) =>
                                row.id === sem.id
                                  ? { ...row, credits: Number.isNaN(v) ? 0 : v }
                                  : row
                              )
                            );
                          }}
                          className="w-16 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 font-mono text-sm font-semibold tabular-nums dark:border-slate-700 dark:bg-slate-800"
                        />
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[11px] font-medium text-slate-400">
                          SGPA
                        </span>
                        <input
                          type="number"
                          min={0}
                          max={10}
                          step={0.01}
                          value={sem.sgpa}
                          onChange={(e) => {
                            const v = parseFloat(e.target.value);
                            setSemesters((prev) =>
                              prev.map((row) =>
                                row.id === sem.id
                                  ? {
                                      ...row,
                                      sgpa: Number.isNaN(v)
                                        ? 0
                                        : Math.max(0, Math.min(10, v)),
                                    }
                                  : row
                              )
                            );
                          }}
                          className="w-20 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 font-mono text-sm font-semibold tabular-nums dark:border-slate-700 dark:bg-slate-800"
                        />
                      </div>
                      <button
                        type="button"
                        aria-label={`Remove ${sem.label}`}
                        onClick={() =>
                          setSemesters((prev) =>
                            prev.length > 1 ? prev.filter((r) => r.id !== sem.id) : prev
                          )
                        }
                        className="ml-auto rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="space-y-4 lg:col-span-5">
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-800/40">
                    <div className="flex items-end justify-between">
                      <div>
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                          Cumulative CGPA
                        </span>
                        <div
                          className="mt-1 font-mono text-4xl font-bold tabular-nums"
                          style={{ color: university.accentHex }}
                        >
                          {cumulativeStats.cgpa.toFixed(2)}
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                          Equivalent %
                        </span>
                        <div className="mt-1 font-mono text-xl font-bold text-slate-900 tabular-nums dark:text-white">
                          {cgpaToPercentage(
                            cumulativeStats.cgpa,
                            regulation.cgpaOffset
                          ).toFixed(2)}
                          %
                        </div>
                      </div>
                    </div>

                    {/* Mini bar chart */}
                    <div className="mt-5 flex h-24 items-end gap-2 border-t border-slate-200 pt-4 dark:border-slate-700">
                      {semesters.map((s) => {
                        const heightPct = Math.max(8, (Math.min(10, s.sgpa) / 10) * 100);
                        return (
                          <div key={s.id} className="flex flex-1 flex-col items-center gap-1">
                            <span className="font-mono text-[10px] font-semibold text-slate-500 tabular-nums">
                              {s.sgpa.toFixed(1)}
                            </span>
                            <div className="flex h-14 w-full items-end rounded-md bg-slate-200/70 dark:bg-slate-700/50">
                              <div
                                className="w-full rounded-md transition-all"
                                style={{
                                  height: `${heightPct}%`,
                                  backgroundColor: university.accentHex,
                                }}
                              />
                            </div>
                            <span className="truncate text-[10px] text-slate-500">
                              {s.label.replace("Sem ", "S")}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Next Semester Target Calculator */}
                  <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                    <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                      <TrendingUp className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                      Next-Semester Target
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-3">
                      <label className="text-xs font-medium text-slate-500">
                        Target CGPA
                        <input
                          type="number"
                          min={5}
                          max={10}
                          step={0.05}
                          value={targetCgpa}
                          onChange={(e) => setTargetCgpa(parseFloat(e.target.value) || 0)}
                          className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-mono text-sm font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                        />
                      </label>
                      <label className="text-xs font-medium text-slate-500">
                        Next Sem Credits
                        <input
                          type="number"
                          min={1}
                          max={40}
                          value={nextSemCredits}
                          onChange={(e) =>
                            setNextSemCredits(parseFloat(e.target.value) || 1)
                          }
                          className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-mono text-sm font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                        />
                      </label>
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {cumulativeStats.neededNextSgpa > 10 ? (
                        <span className="font-semibold text-rose-600 dark:text-rose-400">
                          Requires {cumulativeStats.neededNextSgpa.toFixed(2)} SGPA — not
                          possible in one semester. Aim for 10.0 to reach{" "}
                          {(
                            (cumulativeStats.totalWeighted + 10 * nextSemCredits) /
                            (cumulativeStats.totalCred + nextSemCredits)
                          ).toFixed(2)}{" "}
                          CGPA.
                        </span>
                      ) : cumulativeStats.neededNextSgpa <= 0 ? (
                        <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                          You&rsquo;ve already exceeded {targetCgpa.toFixed(2)} CGPA!
                        </span>
                      ) : (
                        <>
                          You need{" "}
                          <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                            {cumulativeStats.neededNextSgpa.toFixed(2)} SGPA
                          </span>{" "}
                          next semester to hit {targetCgpa.toFixed(2)} CGPA overall.
                        </>
                      )}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
