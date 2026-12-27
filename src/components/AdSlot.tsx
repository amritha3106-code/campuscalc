import React from "react";

interface AdSlotProps {
  format?: "leaderboard" | "rectangle" | "inline";
  label?: string;
  className?: string;
}

/**
 * Clean, policy-safe AdSense placeholder container with fixed dimensions
 * to prevent Cumulative Layout Shift (CLS) once real AdSense units are mounted.
 */
export function AdSlot({
  format = "leaderboard",
  label = "Advertisement",
  className = "",
}: AdSlotProps) {
  const sizeClass =
    format === "leaderboard"
      ? "min-h-[90px] w-full"
      : format === "rectangle"
        ? "min-h-[250px] w-full"
        : "min-h-[100px] w-full";

  return (
    <div
      className={`flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300/80 bg-slate-50/70 px-4 py-3 text-center dark:border-slate-700/80 dark:bg-slate-900/40 ${sizeClass} ${className}`}
      aria-label="Ad placement slot"
    >
      <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
        {label}
      </span>
      <span className="mt-1 text-xs text-slate-400 dark:text-slate-500">
        Google AdSense slot · {format === "leaderboard" ? "728×90 responsive" : format === "rectangle" ? "300×250 responsive" : "In-article fluid"}
      </span>
    </div>
  );
}
