import React from "react";
import type { Metadata } from "next";
import { AttendanceCalculatorWidget } from "@/components/AttendanceCalculatorWidget";
import { AdSlot } from "@/components/AdSlot";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "Attendance Calculator — How Many Classes Can I Skip? (75% & 85% Rule)",
  description:
    "Check how many classes you can safely bunk or must attend to hit 75% (Anna Univ, JNTU, SRM, VIT) or 85% (VTU). Includes a persistent multi-subject daily attendance tracker.",
};

const ATT_FAQS = [
  {
    question: "How is safe bunk count computed?",
    answer:
      "When your attendance is above the required target T (e.g., 75% = 0.75), you can skip up to floor(Attended / T − Total) consecutive classes without dropping below T.",
  },
  {
    question: "Why does VTU use 85% instead of 75%?",
    answer:
      "VTU enforces an 85% per-subject attendance rule by default. Attendance between 75% and 84.9% falls in the VC condonation zone for documented medical or university events.",
  },
  {
    question: "Will my tracked subjects stay saved after I close the tab?",
    answer:
      "Yes. Your subject list and attendance counts are stored automatically in your browser's localStorage so you can return each day and tap +Present or +Absent.",
  },
];

export default function AttendanceCalculatorPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <div className="max-w-3xl">
        <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          Bunk &amp; Attendance Planner
        </span>
        <h1 className="mt-1.5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          &ldquo;How many classes can I skip?&rdquo;
        </h1>
        <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
          Enter your attended and total classes to get an instant safe-to-bunk verdict,
          run what-if scenarios, and log daily lectures per subject right inside your
          browser.
        </p>
      </div>

      <div className="mt-8">
        <AttendanceCalculatorWidget />
      </div>

      <AdSlot format="leaderboard" className="mt-10" />

      <div className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          Quick Reference: Missing Classes Recovery Math
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          Under a <strong>75% rule</strong>, every <strong>1 missed class</strong>{" "}
          requires attending <strong>3 consecutive classes</strong> just to break even.
          Under VTU&rsquo;s <strong>85% rule</strong>, 1 missed class requires nearly{" "}
          <strong>6 consecutive present classes</strong> to recover. That&rsquo;s why
          keeping a small buffer early in the semester saves huge stress before finals.
        </p>
      </div>

      <FaqAccordion faqs={ATT_FAQS} title="Attendance & Condonation FAQs" />
    </div>
  );
}
