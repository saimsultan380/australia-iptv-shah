import React from "react";
import { cn } from "@/lib/cn";
import { CommonwealthStar } from "@/components/SouthernCross";

export interface ResellerDashboardFrameProps {
  className?: string;
}

const DURATION_OPTIONS = [
  "1 Month",
  "3 Months",
  "6 Months",
  "12 Months",
] as const;

const ACCOUNT_SLOTS = [
  { slot: "SUB-AU-01", duration: "12 Months", format: "Xtream Codes", state: "Active" },
  { slot: "SUB-AU-02", duration: "3 Months", format: "M3U Playlist", state: "Active" },
  { slot: "SUB-AU-03", duration: "6 Months", format: "Xtream Codes", state: "Renew" },
  { slot: "SUB-AU-04", duration: "12 Months", format: "IPTV Portal", state: "Active" },
] as const;

/**
 * Code-built Reseller Management Panel preview (abstract structural UI,
 * zero real or invented customer statistics).
 */
export function ResellerDashboardFrame({
  className,
}: ResellerDashboardFrameProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-frame border-2 border-navy bg-white shadow-device select-none",
        className
      )}
      role="img"
      aria-label="IPTV Reseller Management Panel interface preview"
    >
      {/* Window Header */}
      <div className="flex items-center justify-between bg-navy px-5 py-3.5 text-white">
        <div className="flex items-center gap-2.5">
          <CommonwealthStar size={14} tone="red" />
          <span className="font-display text-sm font-extrabold tracking-tight">
            IPTV Reseller Panel
          </span>
        </div>
        <span className="rounded-[8px] bg-white/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white">
          MANAGEMENT CONSOLE
        </span>
      </div>

      {/* Dashboard Body */}
      <div className="space-y-4 p-5 bg-navy-50/60">
        {/* Credit Allocation & Quick Provision Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="rounded-control border border-line bg-white p-3.5">
            <span className="font-mono text-[10px] uppercase tracking-wider text-ink-2">
              RESELLER CREDITS &amp; PACKAGES
            </span>
            <p className="mt-1 font-display text-sm font-bold text-navy">
              Flexible Reseller Allocation
            </p>
            <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-navy-100">
              <div className="h-full w-3/4 bg-navy" />
            </div>
          </div>

          <div className="rounded-control border border-line bg-white p-3.5">
            <span className="font-mono text-[10px] uppercase tracking-wider text-ink-2">
              ACCOUNT DURATIONS
            </span>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {DURATION_OPTIONS.map((dur, idx) => (
                <span
                  key={dur}
                  className={cn(
                    "rounded-[8px] px-2 py-1 font-mono text-[10px] uppercase",
                    idx === 3
                      ? "bg-red text-white font-semibold"
                      : "bg-navy-50 text-navy border border-line"
                  )}
                >
                  {dur}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Subscription Management Ledger */}
        <div className="rounded-control border border-line bg-white p-3.5">
          <div className="mb-2.5 flex items-center justify-between border-b border-line pb-2">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-navy">
              CUSTOMER SUBSCRIPTION MANAGEMENT
            </span>
            <span className="rounded-[6px] bg-navy px-2 py-0.5 font-mono text-[9px] uppercase text-white">
              + CREATE / RENEW
            </span>
          </div>

          <div className="space-y-1.5">
            {ACCOUNT_SLOTS.map((row) => (
              <div
                key={row.slot}
                className="grid grid-cols-[1fr_auto_auto] sm:grid-cols-4 items-center gap-2 rounded-[8px] bg-navy-50 px-3 py-2 text-xs"
              >
                <span className="font-mono text-[11px] font-semibold text-navy">
                  {row.slot}
                </span>
                <span className="font-sans text-ink-2">{row.duration}</span>
                <span className="hidden sm:inline font-mono text-[10px] text-ink-2">
                  {row.format}
                </span>
                <span
                  className={cn(
                    "justify-self-end rounded-[6px] px-2 py-0.5 font-mono text-[9px] font-semibold uppercase",
                    row.state === "Active"
                      ? "bg-navy text-white"
                      : "bg-red text-white"
                  )}
                >
                  {row.state}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
