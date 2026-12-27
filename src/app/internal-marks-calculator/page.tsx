import React from "react";
import type { Metadata } from "next";
import { InternalMarksWidget } from "@/components/InternalMarksWidget";
import { AdSlot } from "@/components/AdSlot";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "Internal & Passing Marks Calculator (Anna Univ, VTU, JNTU R22, SRM, VIT)",
  description:
    "Enter your internal marks to find the exact external exam score required to pass or hit 60%, 75%, 80%, and 90%. Includes VTU CIE/SEE, JNTUH R22 14/40 gate, and VIT CAT/DA/FAT.",
};

const MARKS_FAQS = [
  {
    question: "Can high internal marks save me from a low external exam score?",
    answer:
      "No. Almost every major Indian university enforces an independent external exam floor (e.g., Anna Univ 45% external, VTU 35/100 raw SEE, JNTUH R22 21/60 external, VIT 40/100 raw FAT). Even with full internals, falling below the external gate results in a backlog.",
  },
  {
    question: "Which universities enforce a mandatory minimum internal mark?",
    answer:
      "Among the five covered here, VTU requires at least 20/50 CIE (40%) to sit for SEE, and JNTUH R22 requires at least 14/40 (35%) in internals or else your external exam score is cancelled.",
  },
  {
    question: "How does VIT scale CAT-1, CAT-2, DA, and FAT?",
    answer:
      "CAT-1 (out of 50) scales to 15%, CAT-2 (out of 50) scales to 15%, DA/Quizzes count for 30%, and FAT (out of 100) scales to 40%. You must score at least 40/100 raw in FAT to pass.",
  },
];

export default function InternalMarksCalculatorPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <div className="max-w-3xl">
        <span className="text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
          Exam Pass Target Tool
        </span>
        <h1 className="mt-1.5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          Internal Marks Needed to Pass
        </h1>
        <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
          Plug in your internal marks (or VIT CAT-1, CAT-2 &amp; DA scores) to see the
          exact minimum external paper score required to clear the subject — plus targets
          for First Class, Distinction, and O/S grades.
        </p>
      </div>

      <div className="mt-8">
        <InternalMarksWidget />
      </div>

      <AdSlot format="leaderboard" className="mt-10" />

      <FaqAccordion faqs={MARKS_FAQS} title="Internal & Passing Marks FAQs" />
    </div>
  );
}
