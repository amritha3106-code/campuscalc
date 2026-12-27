import React from "react";
import type { Metadata } from "next";
import { CgpaCalculatorWidget } from "@/components/CgpaCalculatorWidget";
import { AdSlot } from "@/components/AdSlot";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "SGPA & CGPA to Percentage Calculator (Anna Univ, VTU, JNTU, SRM, VIT)",
  description:
    "Convert CGPA to percentage and percentage back to CGPA using official rules for Anna University, VTU 2022/2018, JNTUH R22/R18, SRM IST, and VIT Vellore. Includes SGPA & cumulative target planner.",
};

const CGPA_FAQS = [
  {
    question: "How do I calculate SGPA from subject credits and grades?",
    answer:
      "Multiply each subject's credit weight by the grade point earned (e.g., O = 10, A+ = 9). Sum those weighted points across all subjects and divide by the total credits registered for the semester.",
  },
  {
    question: "Why does VTU 2022 give a higher percentage than VTU 2018 for the same CGPA?",
    answer:
      "VTU replaced (CGPA − 0.75) × 10 with direct CGPA × 10 starting in the 2021/2022 schemes. So an 8.0 CGPA is 72.5% under the 2018 scheme, but 80.0% under the 2022 scheme.",
  },
  {
    question: "Should I apply the 0.5 deduction for JNTUH R22?",
    answer:
      "Yes. JNTUH academic regulations R18 and R22 officially specify Percentage = (CGPA − 0.5) × 10. Select JNTUH R22 or R18 above and CampusCalc applies it automatically.",
  },
];

export default function CgpaCalculatorPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <div className="max-w-3xl">
        <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
          CGPA &amp; SGPA Suite
        </span>
        <h1 className="mt-1.5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          SGPA, CGPA &amp; Percentage Calculator
        </h1>
        <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
          Pick your university and regulation below. Swap instantly between CGPA → %,
          semester GPA calculation, and a multi-semester cumulative CGPA target tracker.
        </p>
      </div>

      <div className="mt-8">
        <CgpaCalculatorWidget />
      </div>

      <AdSlot format="leaderboard" className="mt-10" />

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            SGPA Formula Explained
          </h2>
          <p className="mt-2 font-mono text-sm text-indigo-600 dark:text-indigo-400">
            SGPA = Σ(Credits × Grade Point) ÷ Σ(Credits)
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            High-credit theory courses (usually 4 credits) impact your SGPA twice as much
            as 2-credit labs or electives. Prioritize securing A+/O grades in 4-credit
            core courses to lift your cumulative CGPA fastest.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Placement Cutoffs in India
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Most service-based recruiters (TCS, Infosys, Wipro, Cognizant) require at
            least <strong>60%</strong> (6.0–6.75 CGPA depending on your university
            formula). Many product-based companies set shortlisting filters between{" "}
            <strong>7.0 and 8.0 CGPA</strong> with zero active backlogs.
          </p>
        </div>
      </div>

      <FaqAccordion faqs={CGPA_FAQS} title="CGPA & Percentage FAQs" />
    </div>
  );
}
