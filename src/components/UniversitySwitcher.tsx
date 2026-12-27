"use client";

import React from "react";
import { UNIVERSITIES, UniversitySlug } from "@/lib/universities";
import { useAppContext } from "./AppProvider";

interface UniversitySwitcherProps {
  compact?: boolean;
  onChange?: (slug: UniversitySlug) => void;
}

export function UniversitySwitcher({ compact = false, onChange }: UniversitySwitcherProps) {
  const { university, setUniversitySlug } = useAppContext();

  const handleSelect = (slug: UniversitySlug) => {
    setUniversitySlug(slug);
    onChange?.(slug);
  };

  return (
    <div
      className={`flex flex-wrap items-center gap-2 ${compact ? "" : "justify-center"}`}
      role="tablist"
      aria-label="Select University"
    >
      {UNIVERSITIES.map((uni) => {
        const active = uni.slug === university.slug;
        return (
          <button
            key={uni.slug}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => handleSelect(uni.slug)}
            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-all ${
              active
                ? "border-slate-900 bg-slate-900 text-white shadow-sm dark:border-white dark:bg-white dark:text-slate-900"
                : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600"
            }`}
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: uni.accentHex }}
            />
            {uni.shortName}
          </button>
        );
      })}
    </div>
  );
}
