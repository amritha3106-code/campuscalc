import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Academic Disclaimer",
  description:
    "Official disclaimer regarding CGPA conversion formulas, attendance rules, and passing criteria on CampusCalc.",
};

export default function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
        Academic Disclaimer
      </h1>
      <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        <p>
          CampusCalc is an independent student utility and is{" "}
          <strong>not officially affiliated with, endorsed by, or operated by</strong>{" "}
          Anna University, Visvesvaraya Technological University (VTU), Jawaharlal Nehru
          Technological University (JNTUH/JNTUK), SRM Institute of Science and Technology
          (SRM IST), or Vellore Institute of Technology (VIT).
        </p>
        <p>
          All CGPA-to-percentage formulas, grading scales, internal/external passing
          thresholds, and attendance condonation policies are compiled from publicly
          available university regulation handbooks and circulars.
        </p>
        <p>
          Because universities periodically revise regulations across autonomous
          colleges, batches, and specialized programs (for example, VIT relative grading
          curves or older JNTUK CMM footnotes), always verify final official numbers
          against the reverse side of your issued Consolidated Marks Memo (CMM), grade
          card, or your institution&rsquo;s Controller of Examinations portal (e.g., COE
          portal / VTOP).
        </p>
      </div>
    </div>
  );
}
