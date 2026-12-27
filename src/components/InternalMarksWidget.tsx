"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AlertCircle, CheckCircle2, ShieldAlert } from "lucide-react";
import { useAppContext } from "./AppProvider";
import { UniversitySwitcher } from "./UniversitySwitcher";
import { RegulationSelector } from "./RegulationSelector";
import { analyzeMarks } from "@/lib/calculations";
import { UNIVERSITY_MAP, UniversitySlug } from "@/lib/universities";

export function InternalMarksWidget({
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

  const rule =
    university.regulations.find((r) => r.id === regulationId) ??
    university.regulations[0];

  const [internalMarks, setInternalMarks] = useState(
    Math.round(rule.internalMax * 0.65)
  );
  // VIT dedicated breakdown
  const [cat1, setCat1] = useState(38); // out of 50 -> 15%
  const [cat2, setCat2] = useState(40); // out of 50 -> 15%
  const [da, setDa] = useState(25); // out of 30

  useEffect(() => {
    setInternalMarks(Math.round(rule.internalMax * 0.65));
  }, [rule.id, rule.internalMax]);

  const vitComputedInternal = useMemo(
    () => (cat1 / 50) * 15 + (cat2 / 50) * 15 + da,
    [cat1, cat2, da]
  );

  const effectiveInternal = rule.hasVitBreakdown ? vitComputedInternal : internalMarks;
  const analysis = useMemo(
    () => analyzeMarks(effectiveInternal, rule),
    [effectiveInternal, rule]
  );

  const rawMax = rule.externalRawMax ?? rule.externalMax;
  const hasScaling = rawMax !== rule.externalMax;

  return (
    <div className="space-y-6">
      {!hideSwitcher && (
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-900">
          <UniversitySwitcher compact />
          <RegulationSelector
            university={university}
            regulationId={rule.id}
            onChange={setRegulationId}
          />
        </div>
      )}

      {hideSwitcher && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Select Regulation / Marks Split
          </span>
          <RegulationSelector
            university={university}
            regulationId={rule.id}
            onChange={setRegulationId}
          />
        </div>
      )}

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div
          className="h-1 w-full transition-colors"
          style={{
            backgroundColor: analysis.passImpossible
              ? "#e11d48"
              : university.accentHex,
          }}
        />
        <div className="grid gap-6 p-5 sm:p-7 lg:grid-cols-12">
          {/* Input Column */}
          <div className="space-y-5 lg:col-span-6">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {university.shortName} · {rule.label}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                {rule.note}
              </p>
            </div>

            {rule.hasVitBreakdown ? (
              <div className="space-y-4 rounded-xl border border-violet-200 bg-violet-50/40 p-4 dark:border-violet-900/60 dark:bg-violet-950/20">
                <p className="text-xs font-bold uppercase tracking-wider text-violet-700 dark:text-violet-300">
                  VIT Internal Weightage Calculator (60 Marks)
                </p>
                <div className="grid grid-cols-3 gap-3">
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-300">
                    CAT-1 (/50)
                    <input
                      type="number"
                      min={0}
                      max={50}
                      value={cat1}
                      onChange={(e) =>
                        setCat1(Math.max(0, Math.min(50, Number(e.target.value) || 0)))
                      }
                      className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2 font-mono text-base font-bold tabular-nums dark:border-slate-700 dark:bg-slate-900"
                    />
                    <span className="mt-0.5 block font-mono text-[10px] text-violet-600 dark:text-violet-400">
                      = {((cat1 / 50) * 15).toFixed(1)} / 15
                    </span>
                  </label>

                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-300">
                    CAT-2 (/50)
                    <input
                      type="number"
                      min={0}
                      max={50}
                      value={cat2}
                      onChange={(e) =>
                        setCat2(Math.max(0, Math.min(50, Number(e.target.value) || 0)))
                      }
                      className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2 font-mono text-base font-bold tabular-nums dark:border-slate-700 dark:bg-slate-900"
                    />
                    <span className="mt-0.5 block font-mono text-[10px] text-violet-600 dark:text-violet-400">
                      = {((cat2 / 50) * 15).toFixed(1)} / 15
                    </span>
                  </label>

                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-300">
                    DA / Quiz (/30)
                    <input
                      type="number"
                      min={0}
                      max={30}
                      value={da}
                      onChange={(e) =>
                        setDa(Math.max(0, Math.min(30, Number(e.target.value) || 0)))
                      }
                      className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2 font-mono text-base font-bold tabular-nums dark:border-slate-700 dark:bg-slate-900"
                    />
                    <span className="mt-0.5 block font-mono text-[10px] text-violet-600 dark:text-violet-400">
                      = {da.toFixed(1)} / 30
                    </span>
                  </label>
                </div>
                <div className="flex items-center justify-between border-t border-violet-200 pt-2.5 text-sm font-semibold dark:border-violet-900">
                  <span className="text-slate-700 dark:text-slate-300">
                    Total Internal Secured
                  </span>
                  <span className="font-mono text-lg text-violet-700 dark:text-violet-300">
                    {vitComputedInternal.toFixed(1)} / 60
                  </span>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="internal-marks-input"
                    className="text-sm font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Your Internal Marks (out of {rule.internalMax})
                  </label>
                  <input
                    id="internal-marks-input"
                    type="number"
                    min={0}
                    max={rule.internalMax}
                    value={internalMarks}
                    onChange={(e) => {
                      const v = parseFloat(e.target.value);
                      setInternalMarks(
                        Number.isNaN(v)
                          ? 0
                          : Math.max(0, Math.min(rule.internalMax, v))
                      );
                    }}
                    className="w-24 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-right font-mono text-2xl font-bold text-slate-900 tabular-nums focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
                <input
                  type="range"
                  min={0}
                  max={rule.internalMax}
                  step={0.5}
                  value={internalMarks}
                  onChange={(e) => setInternalMarks(parseFloat(e.target.value))}
                  className="campus-slider mt-3.5 w-full"
                  style={
                    { "--slider-accent": university.accentHex } as React.CSSProperties
                  }
                />
                <div className="mt-2 flex justify-between font-mono text-[11px] text-slate-400">
                  <span>0</span>
                  {rule.minInternal > 0 && (
                    <span className="font-semibold text-amber-600 dark:text-amber-400">
                      Min Gate: {rule.minInternal}
                    </span>
                  )}
                  <span>{rule.internalMax}</span>
                </div>
              </div>
            )}

            {/* Rule Badges */}
            <div className="grid grid-cols-3 gap-2.5 text-center text-xs">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800/50">
                <span className="block text-[10px] font-semibold uppercase text-slate-500">
                  Internal Gate
                </span>
                <span className="mt-1 block font-mono text-sm font-bold text-slate-900 dark:text-white">
                  {rule.minInternal > 0
                    ? `${rule.minInternal}/${rule.internalMax}`
                    : "None"}
                </span>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800/50">
                <span className="block text-[10px] font-semibold uppercase text-slate-500">
                  External Gate
                </span>
                <span className="mt-1 block font-mono text-sm font-bold text-slate-900 dark:text-white">
                  {rule.minExternalRaw ?? rule.minExternal}/{rawMax}
                </span>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800/50">
                <span className="block text-[10px] font-semibold uppercase text-slate-500">
                  Overall Pass
                </span>
                <span className="mt-1 block font-mono text-sm font-bold text-slate-900 dark:text-white">
                  {rule.minTotal}/100
                </span>
              </div>
            </div>
          </div>

          {/* Output Column */}
          <div className="space-y-4 lg:col-span-6">
            {analysis.internalFailed ? (
              <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 dark:border-rose-900 dark:bg-rose-950/30">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-700 dark:text-rose-300">
                  <ShieldAlert className="h-4 w-4" />
                  Below Minimum Internal Gate
                </div>
                <p className="mt-2 text-base font-bold text-rose-900 dark:text-rose-100">
                  You need at least {rule.minInternal}/{rule.internalMax} in internals to
                  pass under {rule.shortLabel}.
                </p>
                <p className="mt-1 text-xs leading-relaxed text-rose-700 dark:text-rose-300">
                  You are short by{" "}
                  <strong>{(rule.minInternal - effectiveInternal).toFixed(1)}</strong>{" "}
                  marks. Under {university.shortName} {rule.shortLabel} rules, scoring
                  below this threshold cancels exam eligibility/pass status even with high
                  external marks.
                </p>
              </div>
            ) : analysis.passImpossible ? (
              <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 dark:border-rose-900 dark:bg-rose-950/30">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-700 dark:text-rose-300">
                  <AlertCircle className="h-4 w-4" />
                  Cannot Reach {rule.minTotal}/100 Total
                </div>
                <p className="mt-2 text-sm text-rose-800 dark:text-rose-200">
                  Even scoring full marks in the external exam gives{" "}
                  <strong>{analysis.maxPossibleTotal.toFixed(1)}/100</strong>.
                </p>
              </div>
            ) : (
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 dark:border-emerald-900/80 dark:bg-emerald-950/30">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="h-4 w-4" />
                  Minimum External Marks Needed to Pass
                </div>
                <div className="mt-3 flex flex-wrap items-baseline gap-4">
                  <div>
                    <span className="font-mono text-5xl font-bold tracking-tight text-emerald-700 tabular-nums dark:text-emerald-300">
                      {Math.ceil(analysis.minExternalRaw)}
                    </span>
                    <span className="ml-1 font-mono text-lg font-semibold text-emerald-700/80 dark:text-emerald-400">
                      / {rawMax}
                    </span>
                    <span className="mt-0.5 block text-[11px] font-medium text-slate-600 dark:text-slate-400">
                      {hasScaling ? "Raw exam paper marks" : "External exam marks"}
                    </span>
                  </div>
                  {hasScaling && (
                    <div className="rounded-xl bg-white/80 px-3.5 py-2 dark:bg-slate-900/60">
                      <span className="font-mono text-xl font-bold text-slate-900 tabular-nums dark:text-white">
                        {analysis.minExternalScaled.toFixed(1)} / {rule.externalMax}
                      </span>
                      <span className="block text-[10px] font-medium text-slate-500">
                        Scaled weightage
                      </span>
                    </div>
                  )}
                </div>
                <p className="mt-3 text-xs text-slate-600 dark:text-slate-300">
                  With{" "}
                  <strong className="font-mono">{effectiveInternal.toFixed(1)}</strong>/
                  {rule.internalMax} internals, your maximum possible total is{" "}
                  <strong className="font-mono">
                    {analysis.maxPossibleTotal.toFixed(1)}/100
                  </strong>
                  .
                </p>
              </div>
            )}

            {/* Grade Target Breakdown Table */}
            <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 font-semibold uppercase tracking-wider text-slate-500 dark:bg-slate-800/60 dark:text-slate-400">
                  <tr>
                    <th className="px-4 py-2.5">Target Score</th>
                    <th className="px-3 py-2.5 text-right">
                      {hasScaling ? `Paper (/${rawMax})` : `External (/${rawMax})`}
                    </th>
                    {hasScaling && (
                      <th className="px-3 py-2.5 text-right">
                        Scaled (/{rule.externalMax})
                      </th>
                    )}
                    <th className="px-4 py-2.5 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {analysis.targets.map((t) => (
                    <tr key={t.label} className="bg-white dark:bg-slate-900">
                      <td className="px-4 py-2.5 font-semibold text-slate-900 dark:text-slate-100">
                        {t.label}{" "}
                        <span className="font-mono font-normal text-slate-500">
                          ({t.targetTotal}%)
                        </span>
                      </td>
                      <td className="px-3 py-2.5 text-right font-mono font-bold tabular-nums text-slate-900 dark:text-white">
                        {t.achievable ? Math.ceil(t.requiredRaw) : "—"}
                      </td>
                      {hasScaling && (
                        <td className="px-3 py-2.5 text-right font-mono text-slate-600 tabular-nums dark:text-slate-400">
                          {t.achievable ? t.requiredScaled.toFixed(1) : "—"}
                        </td>
                      )}
                      <td className="px-4 py-2.5 text-right">
                        {t.achievable ? (
                          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                            Possible
                          </span>
                        ) : (
                          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                            Out of reach
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
