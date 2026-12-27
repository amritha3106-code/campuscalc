"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { UniversityFAQ } from "@/lib/universities";

export function FaqAccordion({
  faqs,
  title = "Frequently Asked Questions",
}: {
  faqs: UniversityFAQ[];
  title?: string;
}) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="mt-14" aria-label={title}>
      <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
        {title}
      </h2>
      <div className="mt-5 divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
        {faqs.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={faq.question}>
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-50 sm:text-base dark:text-white dark:hover:bg-slate-800/50"
                aria-expanded={isOpen}
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-5 pb-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
