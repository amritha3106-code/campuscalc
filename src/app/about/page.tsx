import React from "react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About CampusCalc",
  description:
    "Learn why we built CampusCalc — a fast, accurate, ad-supported free calculator hub for Indian engineering students across Anna Univ, VTU, JNTU, SRM, and VIT.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
        About CampusCalc
      </h1>
      <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
        <p>
          Every semester, millions of Indian engineering students search for the exact
          same answers: <em>&ldquo;What is my CGPA as a percentage under my scheme?&rdquo;</em>,{" "}
          <em>&ldquo;How many classes can I safely skip?&rdquo;</em>, and{" "}
          <em>&ldquo;How many external marks do I need to pass?&rdquo;</em>
        </p>
        <p>
          Most existing calculator sites are slow, buried in pop-ups, or silently apply
          the wrong formula (for example, using VTU&rsquo;s 2018 formula for a 2022
          scheme student, or ignoring JNTUH R22&rsquo;s strict 14/40 internal gate).
        </p>
        <p>
          <strong>CampusCalc</strong> brings all five major university systems —{" "}
          Anna University, VTU, JNTU (JNTUH/JNTUK), SRM IST, and VIT Vellore — into one
          clean, lightning-fast, zero-login hub. Every calculation runs locally in your
          browser, and your subjects and attendance logs stay privately on your own
          device.
        </p>
        <p>
          To keep CampusCalc free forever without paywalls or accounts, this site may
          display non-intrusive ads and clearly disclosed affiliate links to student
          laptops, courses, and exam-prep resources.
        </p>
      </div>
      <div className="mt-8">
        <Link
          href="/"
          className="inline-flex rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Back to Calculators
        </Link>
      </div>
    </div>
  );
}
