"use client";

import React from "react";
import { UniversityConfig } from "@/lib/universities";

export function RegulationSelector({
  university,
  regulationId,
  onChange,
}: {
  university: UniversityConfig;
  regulationId: string;
  onChange: (id: string) => void;
}) {
  if (university.regulations.length <= 1) {
    return (
      <span className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
        {university.regulations[0].label}
      </span>
    );
  }

  return (
    <div className="inline-flex flex-wrap gap-1.5 rounded-xl bg-slate-100 p-1 dark:bg-slate-800/80">
      {university.regulations.map((reg) => {
        const active = reg.id === regulationId;
        return (
          <button
            key={reg.id}
            type="button"
            onClick={() => onChange(reg.id)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
              active
                ? "bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-white"
                : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            }`}
          >
            {reg.shortLabel}
          </button>
        );
      })}
    </div>
  );
}
