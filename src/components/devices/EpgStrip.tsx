import React from "react";
import { cn } from "@/lib/cn";
import { CommonwealthStar } from "@/components/SouthernCross";

export interface EpgStripProps {
  animate?: boolean;
  className?: string;
}

const TIME_SLOTS = ["19:00", "19:30", "20:00", "20:30", "21:00"] as const;

const EPG_ROWS: ReadonlyArray<{
  code: string;
  channelGroup: string;
  programmes: ReadonlyArray<{
    title: string;
    span: number;
    tone: "navy" | "white" | "red" | "soft";
  }>;
}> = [
  {
    code: "01",
    channelGroup: "Live Australian TV",
    programmes: [
      { title: "News & Current Affairs", span: 2, tone: "white" },
      { title: "Lifestyle & Reality Television", span: 2, tone: "navy" },
      { title: "Entertainment", span: 2, tone: "soft" },
    ],
  },
  {
    code: "02",
    channelGroup: "Australian Rules",
    programmes: [
      { title: "AFL & AFLW Regular-Season Fixtures", span: 3, tone: "red" },
      { title: "Sporting Highlights", span: 3, tone: "white" },
    ],
  },
  {
    code: "03",
    channelGroup: "Rugby & Cricket",
    programmes: [
      { title: "NRL & Super Rugby", span: 2, tone: "soft" },
      { title: "Live Cricket · Test & T20", span: 4, tone: "navy" },
    ],
  },
  {
    code: "04",
    channelGroup: "Movies & Series",
    programmes: [
      { title: "Movies & On-Demand", span: 3, tone: "white" },
      { title: "Documentaries & Educational", span: 3, tone: "soft" },
    ],
  },
];

/**
 * Electronic Programme Guide (EPG) strip built in code.
 * Uses neutral 24-hour clock slots (no time-zone abbreviations, per content.md).
 */
export function EpgStrip({ animate = true, className }: EpgStripProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-frame border border-line bg-white p-4 sm:p-5 select-none",
        className
      )}
      role="img"
      aria-label="Electronic Programme Guide schedule preview"
    >
      {/* Top Bar */}
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
        <div className="flex items-center gap-2">
          <CommonwealthStar size={12} tone="red" />
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-navy">
            ELECTRONIC PROGRAMME GUIDE (EPG)
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-[8px] bg-red-50 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-red">
            <span className="h-1.5 w-1.5 rounded-full bg-red" />
            LIVE SCHEDULE
          </span>
          <span className="rounded-[8px] bg-navy-50 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-navy">
            HD · FULL HD · 4K
          </span>
        </div>
      </div>

      {/* Time Header Row */}
      <div className="grid grid-cols-[120px_1fr] sm:grid-cols-[148px_1fr] gap-3 items-center mb-2">
        <span className="font-mono text-[10px] uppercase tracking-wider text-ink-2">
          CATEGORIES
        </span>
        <div className="grid grid-cols-5 font-mono text-[10px] uppercase tracking-wider text-ink-2">
          {TIME_SLOTS.map((slot) => (
            <span key={slot}>{slot}</span>
          ))}
        </div>
      </div>

      {/* Guide Rows + Red Playhead */}
      <div className="relative space-y-2">
        {/* Vertical Red NOW Playhead */}
        <div
          className="pointer-events-none absolute top-0 bottom-0 left-[46%] z-10 w-[2px] bg-red"
          aria-hidden="true"
        >
          <span className="absolute -top-1.5 -left-[3px] h-2 w-2 rounded-full bg-red" />
        </div>

        {EPG_ROWS.map((row) => (
          <div
            key={row.code}
            className="grid grid-cols-[120px_1fr] sm:grid-cols-[148px_1fr] gap-3 items-stretch"
          >
            {/* Channel Category Label */}
            <div className="flex items-center gap-2 rounded-control border border-line bg-navy-50 px-2.5 py-2">
              <span className="font-mono text-[10px] font-semibold text-red">
                {row.code}
              </span>
              <span className="truncate font-display text-xs font-bold text-navy">
                {row.channelGroup}
              </span>
            </div>

            {/* Programme Blocks Track */}
            <div className="overflow-hidden rounded-control bg-navy-50/50">
              <div
                className={cn(
                  "grid grid-cols-6 gap-1.5 h-full min-w-[380px]",
                  animate && "animate-au-epg"
                )}
              >
                {row.programmes.map((prog) => (
                  <div
                    key={prog.title}
                    style={{ gridColumn: `span ${prog.span} / span ${prog.span}` }}
                    className={cn(
                      "flex items-center justify-between rounded-[10px] px-3 py-2 border text-xs font-semibold",
                      prog.tone === "navy" &&
                        "bg-navy text-white border-navy",
                      prog.tone === "red" &&
                        "bg-red text-white border-red",
                      prog.tone === "soft" &&
                        "bg-navy-100 text-navy border-line",
                      prog.tone === "white" &&
                        "bg-white text-ink border-line"
                    )}
                  >
                    <span className="truncate font-display">{prog.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
