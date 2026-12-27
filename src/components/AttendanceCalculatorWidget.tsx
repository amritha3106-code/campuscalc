"use client";

import React, { useEffect, useState } from "react";
import {
  CheckCircle2,
  AlertTriangle,
  XOctagon,
  Plus,
  Trash2,
  Calendar,
} from "lucide-react";
import { useAppContext } from "./AppProvider";
import { UniversitySwitcher } from "./UniversitySwitcher";
import { calculateAttendance } from "@/lib/calculations";
import {
  loadAttendanceCourses,
  saveAttendanceCourses,
  TrackedCourseAttendance,
} from "@/lib/storage";
import { UNIVERSITY_MAP, UniversitySlug } from "@/lib/universities";

function makeId() {
  return Math.random().toString(36).slice(2, 9);
}

const DEFAULT_COURSES: TrackedCourseAttendance[] = [
  { id: "c1", name: "Data Structures & Algorithms", attended: 34, total: 40 },
  { id: "c2", name: "Database Management Systems", attended: 26, total: 36 },
  { id: "c3", name: "Operating Systems", attended: 29, total: 35 },
  { id: "c4", name: "Computer Networks", attended: 20, total: 32 },
];

export function AttendanceCalculatorWidget({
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

  const [attended, setAttended] = useState(32);
  const [total, setTotal] = useState(40);
  const [targetPercent, setTargetPercent] = useState(university.attendanceMin);
  const [simSkip, setSimSkip] = useState(3);
  const [courses, setCourses] = useState<TrackedCourseAttendance[]>([]);
  const [newCourseName, setNewCourseName] = useState("");

  useEffect(() => {
    setTargetPercent(university.attendanceMin);
  }, [university.attendanceMin]);

  useEffect(() => {
    const saved = loadAttendanceCourses();
    if (saved && saved.length > 0) {
      setCourses(saved);
    } else {
      setCourses(DEFAULT_COURSES);
    }
  }, []);

  useEffect(() => {
    if (courses.length > 0) {
      saveAttendanceCourses(courses);
    }
  }, [courses]);

  const result = calculateAttendance(
    attended,
    total,
    targetPercent,
    university.attendanceCondonationMin
  );

  const simPctAfterSkip = total + simSkip > 0 ? (attended / (total + simSkip)) * 100 : 100;
  const simPctAfterAttend =
    total + simSkip > 0 ? ((attended + simSkip) / (total + simSkip)) * 100 : 100;

  const statusConfig =
    result.status === "safe"
      ? {
          icon: CheckCircle2,
          bg: "bg-emerald-50 border-emerald-200 dark:bg-emerald-950/30 dark:border-emerald-900",
          text: "text-emerald-700 dark:text-emerald-300",
          bar: "#059669",
          badge: "SAFE TO BUNK",
        }
      : result.status === "condonation"
        ? {
            icon: AlertTriangle,
            bg: "bg-amber-50 border-amber-200 dark:bg-amber-950/30 dark:border-amber-900",
            text: "text-amber-800 dark:text-amber-300",
            bar: "#d97706",
            badge: "CONDONATION ZONE",
          }
        : {
            icon: XOctagon,
            bg: "bg-rose-50 border-rose-200 dark:bg-rose-950/30 dark:border-rose-900",
            text: "text-rose-700 dark:text-rose-300",
            bar: "#e11d48",
            badge: "DETENTION RISK",
          };

  const StatusIcon = statusConfig.icon;

  const handleAddCourse = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newCourseName.trim();
    if (!trimmed) return;
    setCourses((prev) => [
      ...prev,
      { id: makeId(), name: trimmed, attended: 10, total: 12 },
    ]);
    setNewCourseName("");
  };

  return (
    <div className="space-y-6">
      {!hideSwitcher && (
        <div className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-900">
          <UniversitySwitcher compact />
          <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
            Official Min: {university.attendanceMin}% · Condonation:{" "}
            {university.attendanceCondonationMin}%
          </span>
        </div>
      )}

      {/* Primary Calculator */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div
          className="h-1 w-full transition-colors"
          style={{ backgroundColor: statusConfig.bar }}
        />
        <div className="grid gap-6 p-5 sm:p-7 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              <label className="block">
                <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Classes Attended
                </span>
                <input
                  type="number"
                  min={0}
                  max={total}
                  value={attended}
                  onChange={(e) => {
                    const v = Math.max(0, parseInt(e.target.value, 10) || 0);
                    setAttended(v);
                    if (v > total) setTotal(v);
                  }}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 font-mono text-2xl font-bold text-slate-900 tabular-nums focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </label>

              <label className="block">
                <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Total Classes Held
                </span>
                <input
                  type="number"
                  min={0}
                  value={total}
                  onChange={(e) => {
                    const v = Math.max(0, parseInt(e.target.value, 10) || 0);
                    setTotal(v);
                    if (attended > v) setAttended(v);
                  }}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 font-mono text-2xl font-bold text-slate-900 tabular-nums focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </label>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Target Attendance Requirement
                </span>
                <span className="font-mono text-sm font-bold text-slate-900 tabular-nums dark:text-white">
                  {targetPercent}%
                </span>
              </div>
              <input
                type="range"
                min={60}
                max={95}
                step={1}
                value={targetPercent}
                onChange={(e) => setTargetPercent(parseInt(e.target.value, 10))}
                className="campus-slider mt-2.5 w-full"
                style={{ "--slider-accent": statusConfig.bar } as React.CSSProperties}
              />
              <div className="mt-2 flex gap-2">
                {[65, 75, 80, 85, 90].map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setTargetPercent(p)}
                    className={`rounded-md border px-2.5 py-1 font-mono text-xs font-semibold ${
                      targetPercent === p
                        ? "border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-900"
                        : "border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {p}%
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Tap Simulator */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/40">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  <Calendar className="h-3.5 w-3.5" />
                  What-If Planner
                </span>
                <span className="font-mono text-xs font-bold text-slate-900 dark:text-white">
                  Next {simSkip} classes
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={15}
                value={simSkip}
                onChange={(e) => setSimSkip(parseInt(e.target.value, 10))}
                className="campus-slider mt-2.5 w-full"
                style={{ "--slider-accent": university.accentHex } as React.CSSProperties}
              />
              <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-lg bg-white p-2.5 dark:bg-slate-900">
                  <span className="text-slate-500">If you skip all {simSkip}:</span>
                  <div className="mt-0.5 font-mono text-base font-bold text-rose-600 tabular-nums dark:text-rose-400">
                    {simPctAfterSkip.toFixed(1)}%
                  </div>
                </div>
                <div className="rounded-lg bg-white p-2.5 dark:bg-slate-900">
                  <span className="text-slate-500">If you attend all {simSkip}:</span>
                  <div className="mt-0.5 font-mono text-base font-bold text-emerald-600 tabular-nums dark:text-emerald-400">
                    {simPctAfterAttend.toFixed(1)}%
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Big Verdict Panel */}
          <div
            className={`flex flex-col justify-between rounded-2xl border p-6 lg:col-span-6 ${statusConfig.bg}`}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider ${statusConfig.text}`}
                >
                  <StatusIcon className="h-4 w-4" />
                  {statusConfig.badge}
                </span>
                <span className="font-mono text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {attended}/{total} held
                </span>
              </div>

              <div className="mt-3 flex items-baseline gap-3">
                <span
                  className="font-mono text-5xl font-bold tracking-tight tabular-nums"
                  style={{ color: statusConfig.bar }}
                >
                  {result.currentPercent.toFixed(2)}%
                </span>
                <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
                  vs {targetPercent}% target
                </span>
              </div>

              {/* Visual Progress Bar with Target Marker */}
              <div className="relative mt-4 h-3.5 w-full overflow-hidden rounded-full bg-white/80 dark:bg-slate-900/60">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${Math.min(100, result.currentPercent)}%`,
                    backgroundColor: statusConfig.bar,
                  }}
                />
                <div
                  className="absolute top-0 h-full w-0.5 bg-slate-900 dark:bg-white"
                  style={{ left: `${targetPercent}%` }}
                  title={`${targetPercent}% threshold`}
                />
              </div>

              <div className="mt-5 rounded-xl bg-white/85 p-4 dark:bg-slate-900/80">
                {result.status === "safe" ? (
                  <p className="text-base font-medium leading-relaxed text-slate-900 dark:text-white">
                    You can safely skip{" "}
                    <span className="font-mono text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                      {result.canSkip}
                    </span>{" "}
                    consecutive {result.canSkip === 1 ? "class" : "classes"} and still
                    stay at or above <strong>{targetPercent}%</strong>.
                  </p>
                ) : (
                  <p className="text-base font-medium leading-relaxed text-slate-900 dark:text-white">
                    Attend the next{" "}
                    <span className="font-mono text-2xl font-bold text-rose-600 dark:text-rose-400">
                      {result.mustAttend}
                    </span>{" "}
                    consecutive {result.mustAttend === 1 ? "class" : "classes"} without
                    bunking to reach <strong>{targetPercent}%</strong>.
                  </p>
                )}

                {result.status === "detained" && (
                  <p className="mt-2 text-xs font-medium text-rose-600 dark:text-rose-400">
                    Need {result.classesNeededForCondonation} consecutive classes just to
                    enter the {university.attendanceCondonationMin}% condonation zone.
                  </p>
                )}
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-lg bg-white/70 px-3 py-2 dark:bg-slate-900/60">
                <span className="text-slate-500">Attend next 1:</span>{" "}
                <strong className="font-mono text-emerald-700 dark:text-emerald-400">
                  {result.nextClassIfPresent.toFixed(1)}%
                </strong>
              </div>
              <div className="rounded-lg bg-white/70 px-3 py-2 dark:bg-slate-900/60">
                <span className="text-slate-500">Miss next 1:</span>{" "}
                <strong className="font-mono text-rose-700 dark:text-rose-400">
                  {result.nextClassIfAbsent.toFixed(1)}%
                </strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Persistent Multi-Subject Daily Attendance Tracker */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              My Subject Attendance Tracker
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Tap +Present or +Absent after each lecture. Saved automatically in your
              browser.
            </p>
          </div>
          <form onSubmit={handleAddCourse} className="flex w-full gap-2 sm:w-auto">
            <input
              type="text"
              placeholder="Add subject (e.g. ML)"
              value={newCourseName}
              onChange={(e) => setNewCourseName(e.target.value)}
              className="flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-900 focus:border-indigo-500 focus:outline-none sm:w-44 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900"
            >
              <Plus className="h-3.5 w-3.5" />
              Add
            </button>
          </form>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {courses.map((course) => {
            const st = calculateAttendance(
              course.attended,
              course.total,
              university.attendanceMin,
              university.attendanceCondonationMin
            );
            const barColor =
              st.status === "safe"
                ? "#059669"
                : st.status === "condonation"
                  ? "#d97706"
                  : "#e11d48";

            return (
              <div
                key={course.id}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                      {course.name}
                    </h4>
                    <p className="mt-0.5 font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                      {course.attended}/{course.total} classes ·{" "}
                      {st.status === "safe"
                        ? `Can skip ${st.canSkip}`
                        : `Attend ${st.mustAttend} more`}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className="font-mono text-lg font-bold tabular-nums"
                      style={{ color: barColor }}
                    >
                      {st.currentPercent.toFixed(1)}%
                    </span>
                    <button
                      type="button"
                      aria-label={`Delete ${course.name}`}
                      onClick={() =>
                        setCourses((prev) => prev.filter((c) => c.id !== course.id))
                      }
                      className="rounded-md p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${Math.min(100, st.currentPercent)}%`,
                      backgroundColor: barColor,
                    }}
                  />
                </div>

                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setCourses((prev) =>
                        prev.map((c) =>
                          c.id === course.id
                            ? { ...c, attended: c.attended + 1, total: c.total + 1 }
                            : c
                        )
                      )
                    }
                    className="flex-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-700"
                  >
                    + Present
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setCourses((prev) =>
                        prev.map((c) =>
                          c.id === course.id ? { ...c, total: c.total + 1 } : c
                        )
                      )
                    }
                    className="flex-1 rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-rose-700"
                  >
                    + Absent
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* University Policy Callout */}
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
        <strong className="text-slate-900 dark:text-white">
          {university.shortName} Policy Note:
        </strong>{" "}
        {university.attendancePolicyNote}
      </div>
    </div>
  );
}
