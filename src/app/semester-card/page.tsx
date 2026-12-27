import React, { Suspense } from "react";
import type { Metadata } from "next";
import { SemesterCardStudio } from "@/components/SemesterCardStudio";
import { AdSlot } from "@/components/AdSlot";

export const metadata: Metadata = {
  title: "Shareable Semester Card Generator — Export PNG for WhatsApp & Instagram",
  description:
    "Create clean, university-branded semester result cards with your SGPA, CGPA, percentage, and attendance. Download crisp 1080×1080 or Story PNGs right in your browser.",
};

export default function SemesterCardPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <div className="max-w-3xl">
        <span className="text-xs font-semibold uppercase tracking-wider text-rose-600 dark:text-rose-400">
          Card Studio
        </span>
        <h1 className="mt-1.5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          Shareable Semester Card
        </h1>
        <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
          Celebrate a clean semester on WhatsApp, LinkedIn, or Instagram Stories. Pick a
          theme, customize your stats (or hide your name), and export a retina-sharp PNG.
        </p>
      </div>

      <div className="mt-8">
        <Suspense
          fallback={
            <div className="flex h-64 items-center justify-center rounded-2xl border border-slate-200 bg-white text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900">
              Loading Card Studio…
            </div>
          }
        >
          <SemesterCardStudio />
        </Suspense>
      </div>

      <AdSlot format="leaderboard" className="mt-12" />
    </div>
  );
}
