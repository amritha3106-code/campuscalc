"use client";

import React, { useState } from "react";
import { Calculator, CalendarCheck2, ClipboardCheck } from "lucide-react";
import { UniversitySlug } from "@/lib/universities";
import { CgpaCalculatorWidget } from "./CgpaCalculatorWidget";
import { AttendanceCalculatorWidget } from "./AttendanceCalculatorWidget";
import { InternalMarksWidget } from "./InternalMarksWidget";

export function UniversityMiniHub({ slug }: { slug: UniversitySlug }) {
  const [tool, setTool] = useState<"cgpa" | "attendance" | "marks">("cgpa");

  return (
    <div className="space-y-4">
      <div className="inline-flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-white p-1.5 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
        {[
          { id: "cgpa", label: "CGPA & SGPA", icon: Calculator },
          { id: "attendance", label: "Attendance Bunk Tracker", icon: CalendarCheck2 },
          { id: "marks", label: "Internal & Pass Marks", icon: ClipboardCheck },
        ].map((item) => {
          const Icon = item.icon;
          const active = tool === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTool(item.id as "cgpa" | "attendance" | "marks")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                active
                  ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800"
              }`}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </button>
          );
        })}
      </div>

      {tool === "cgpa" && (
        <CgpaCalculatorWidget fixedUniversitySlug={slug} hideSwitcher />
      )}
      {tool === "attendance" && (
        <AttendanceCalculatorWidget fixedUniversitySlug={slug} hideSwitcher />
      )}
      {tool === "marks" && (
        <InternalMarksWidget fixedUniversitySlug={slug} hideSwitcher />
      )}
    </div>
  );
}
