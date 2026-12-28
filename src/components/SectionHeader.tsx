import React from "react";
import { cn } from "@/lib/cn";
import { CommonwealthStar } from "@/components/SouthernCross";

export interface SectionHeaderProps {
  label: string;
  onDark?: boolean;
  className?: string;
}

/**
 * Compact Australian flag-palette section eyebrow badge:
 * 20px flat red circle + 7-point white Commonwealth star + crisp mono label.
 */
export function SectionHeader({
  label,
  onDark = false,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn("mb-3.5", className)}>
      <span
        className={cn(
          "inline-flex items-center gap-2 rounded-full border py-1 pl-1.5 pr-3.5 select-none",
          onDark
            ? "border-white/22 bg-white/10 text-white"
            : "border-navy/15 bg-white text-navy shadow-[0_2px_8px_rgba(1,33,105,0.06)]"
        )}
      >
        <span
          className="inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-red text-white"
          aria-hidden="true"
        >
          <CommonwealthStar size={11} tone="white" />
        </span>
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.09em] leading-none">
          {label}
        </span>
      </span>
    </div>
  );
}
