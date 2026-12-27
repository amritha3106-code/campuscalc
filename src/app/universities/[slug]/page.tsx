import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin, CheckCircle2, AlertTriangle } from "lucide-react";
import {
  getUniversityBySlug,
  UNIVERSITIES,
} from "@/lib/universities";
import { UniversityMiniHub } from "@/components/UniversityMiniHub";
import { AdSlot } from "@/components/AdSlot";
import { FaqAccordion } from "@/components/FaqAccordion";

export function generateStaticParams() {
  return UNIVERSITIES.map((uni) => ({ slug: uni.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const uni = getUniversityBySlug(slug);
  if (!uni) return { title: "University Not Found" };
  return {
    title: uni.seoTitle,
    description: uni.seoDescription,
    openGraph: {
      title: uni.seoTitle,
      description: uni.seoDescription,
      type: "article",
    },
  };
}

export default async function UniversityDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const uni = getUniversityBySlug(slug);
  if (!uni) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: uni.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* University Banner Header */}
      <section className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/50">
        <div
          className="h-1.5 w-full"
          style={{ backgroundColor: uni.accentHex }}
        />
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Universities
          </Link>

          <div className="mt-4 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${uni.accentBadgeClass}`}
                >
                  {uni.tagline}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                  <MapPin className="h-3.5 w-3.5" />
                  {uni.location}
                </span>
              </div>
              <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                {uni.name} Calculators &amp; Rules
              </h1>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                {uni.overview}
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {uni.highlights.map((h) => (
              <div
                key={h}
                className="flex items-start gap-2 rounded-xl border border-slate-200 bg-slate-50/80 p-3 text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0"
                  style={{ color: uni.accentHex }}
                />
                {h}
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        {/* Pre-configured Interactive Calculator Hub */}
        <UniversityMiniHub slug={uni.slug} />

        <AdSlot format="leaderboard" className="my-12" />

        {/* Text-Rich SEO Reference Sections */}
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Official Grading Scale Table */}
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              {uni.shortName} Official 10-Point Grading Scale
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              Minimum passing grade: <strong>{uni.passGradeLabel}</strong> · Minimum
              cumulative CGPA for degree award: <strong>{uni.minDegreeCgpa.toFixed(1)}</strong>
            </p>

            <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:bg-slate-800/70 dark:text-slate-400">
                  <tr>
                    <th className="px-4 py-3">Letter Grade</th>
                    <th className="px-4 py-3">Grade Point</th>
                    <th className="px-4 py-3">Marks Range</th>
                    <th className="px-4 py-3">Performance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {uni.grades.map((g) => (
                    <tr key={g.grade}>
                      <td className="px-4 py-3 font-mono font-bold text-slate-900 dark:text-white">
                        {g.grade}
                      </td>
                      <td className="px-4 py-3 font-mono font-semibold text-slate-700 dark:text-slate-300">
                        {g.points}
                      </td>
                      <td className="px-4 py-3 font-mono text-xs text-slate-600 dark:text-slate-400">
                        {g.range}
                      </td>
                      <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                        {g.label}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {uni.slug === "vit" && (
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                * VIT primarily uses relative grading based on class mean and standard
                deviation; percentage ranges shown above reflect typical absolute
                benchmarks.
              </p>
            )}
          </div>

          {/* Regulations & Attendance Sidebar */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Supported Regulations &amp; Splits
              </h3>
              <div className="mt-3 space-y-3">
                {uni.regulations.map((reg) => (
                  <div
                    key={reg.id}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-800/40"
                  >
                    <p className="font-bold text-slate-900 dark:text-white">
                      {reg.label}
                    </p>
                    <p className="mt-1 font-mono text-[11px] font-semibold text-indigo-600 dark:text-indigo-400">
                      Formula: {reg.cgpaFormulaLabel} · Split: {reg.internalMax}:
                      {reg.externalMax}
                    </p>
                    <p className="mt-1.5 leading-relaxed text-slate-600 dark:text-slate-300">
                      {reg.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 dark:border-amber-900/70 dark:bg-amber-950/20">
              <div className="flex items-center gap-2 text-sm font-bold text-amber-900 dark:text-amber-300">
                <AlertTriangle className="h-4 w-4" />
                Attendance &amp; Condonation Rule
              </div>
              <p className="mt-2 text-xs leading-relaxed text-amber-900/90 dark:text-amber-200/90">
                {uni.attendancePolicyNote}
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                <div className="rounded-lg bg-white/80 p-2.5 dark:bg-slate-900/60">
                  <span className="block text-[10px] font-semibold uppercase text-slate-500">
                    Mandatory Min
                  </span>
                  <span className="font-mono text-base font-bold text-slate-900 dark:text-white">
                    {uni.attendanceMin}%
                  </span>
                </div>
                <div className="rounded-lg bg-white/80 p-2.5 dark:bg-slate-900/60">
                  <span className="block text-[10px] font-semibold uppercase text-slate-500">
                    Condonation Floor
                  </span>
                  <span className="font-mono text-base font-bold text-slate-900 dark:text-white">
                    {uni.attendanceCondonationMin}%
                  </span>
                </div>
              </div>
              <p className="mt-2 text-[11px] font-medium text-amber-800 dark:text-amber-300">
                Below {uni.attendanceCondonationMin}%: {uni.attendanceDetentionGrade}
              </p>
            </div>
          </div>
        </div>

        <FaqAccordion
          faqs={uni.faqs}
          title={`${uni.shortName} Frequently Asked Questions`}
        />

        {/* Cross-links to other universities */}
        <section className="mt-14 border-t border-slate-200 pt-8 dark:border-slate-800">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Explore Other Universities
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {UNIVERSITIES.filter((u) => u.slug !== uni.slug).map((other) => (
              <Link
                key={other.slug}
                href={`/universities/${other.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:border-indigo-300 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: other.accentHex }}
                />
                {other.shortName} Calculator
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
