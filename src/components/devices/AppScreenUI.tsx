import React from "react";
import { cn } from "@/lib/cn";
import { CommonwealthStar } from "@/components/SouthernCross";

export type ScreenMode = "home" | "sports" | "trial" | "4k";
export type ScreenDensity = "tv" | "laptop" | "tablet" | "phone";

export interface AppScreenUIProps {
  mode?: ScreenMode;
  density?: ScreenDensity;
  animate?: boolean;
  className?: string;
}

const MODE_COPY: Record<
  ScreenMode,
  {
    badge: string;
    resolution: string;
    title: string;
    subtitle: string;
    activeTab: number;
  }
> = {
  home: {
    badge: "LIVE AUSTRALIAN TV",
    resolution: "4K ULTRA HD",
    title: "Australian & International Entertainment",
    subtitle: "Live television, sports, movies & TV series",
    activeTab: 0,
  },
  sports: {
    badge: "LIVE SPORTS IPTV",
    resolution: "HD · FULL HD · 4K",
    title: "AFL, NRL, Cricket, Football & PPV",
    subtitle: "Domestic & international match-day programming",
    activeTab: 1,
  },
  trial: {
    badge: "IPTV FREE TRIAL",
    resolution: "NBN & WI-FI",
    title: "Evaluate Live TV & Picture Quality",
    subtitle: "Test player compatibility on your home internet",
    activeTab: 0,
  },
  "4k": {
    badge: "STREAMING QUALITY",
    resolution: "25+ MBPS · 4K",
    title: "HD, Full HD & 4K IPTV Streaming",
    subtitle: "SD 3–5 Mbps · HD 720p · Full HD 1080p · 4K Ultra HD",
    activeTab: 2,
  },
};

const NAV_TABS = [
  "Live TV",
  "Live Sports",
  "Movies",
  "Series",
  "EPG Guide",
] as const;

const CONTENT_TILES: ReadonlyArray<{
  category: string;
  meta: string;
  surface: "navy" | "white" | "red" | "soft";
  motif: "oval" | "bars" | "frame" | "grid";
}> = [
  {
    category: "Australian Rules Football",
    meta: "AFL & AFLW",
    surface: "navy",
    motif: "oval",
  },
  {
    category: "Live Cricket",
    meta: "Test · BBL · T20",
    surface: "white",
    motif: "bars",
  },
  {
    category: "Rugby League & Union",
    meta: "NRL & Origin",
    surface: "red",
    motif: "oval",
  },
  {
    category: "Movies & On-Demand",
    meta: "Action · Drama",
    surface: "soft",
    motif: "frame",
  },
  {
    category: "TV Shows & Series",
    meta: "AU & International",
    surface: "white",
    motif: "grid",
  },
];

function TileMotif({
  motif,
  dark,
}: {
  motif: "oval" | "bars" | "frame" | "grid";
  dark: boolean;
}) {
  const stroke = dark ? "rgba(255,255,255,0.32)" : "rgba(1,33,105,0.22)";

  if (motif === "oval") {
    return (
      <svg
        viewBox="0 0 64 28"
        className="h-5 w-11 shrink-0"
        fill="none"
        aria-hidden="true"
      >
        <ellipse cx="32" cy="14" rx="28" ry="11" stroke={stroke} strokeWidth="1.5" />
        <line x1="32" y1="3" x2="32" y2="25" stroke={stroke} strokeWidth="1.2" />
      </svg>
    );
  }

  if (motif === "bars") {
    return (
      <svg
        viewBox="0 0 48 24"
        className="h-4 w-9 shrink-0"
        fill="none"
        aria-hidden="true"
      >
        <rect x="4" y="10" width="6" height="11" fill={stroke} />
        <rect x="15" y="4" width="6" height="17" fill={stroke} />
        <rect x="26" y="8" width="6" height="13" fill={stroke} />
        <rect x="37" y="6" width="6" height="15" fill={stroke} />
      </svg>
    );
  }

  if (motif === "frame") {
    return (
      <svg
        viewBox="0 0 48 24"
        className="h-4 w-9 shrink-0"
        fill="none"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="42" height="18" rx="3" stroke={stroke} strokeWidth="1.5" />
        <polygon points="21,8 30,12 21,16" fill={stroke} />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 48 24"
      className="h-4 w-9 shrink-0"
      fill="none"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="8" rx="1.5" fill={stroke} />
      <rect x="25" y="3" width="18" height="8" rx="1.5" fill={stroke} />
      <rect x="3" y="14" width="18" height="7" rx="1.5" fill={stroke} />
      <rect x="25" y="14" width="18" height="7" rx="1.5" fill={stroke} />
    </svg>
  );
}

export function AppScreenUI({
  mode = "home",
  density = "tv",
  animate = true,
  className,
}: AppScreenUIProps) {
  const copy = MODE_COPY[mode];
  const isPhone = density === "phone";
  const isCompact = density === "tablet" || density === "laptop";

  if (isPhone) {
    return (
      <div
        className={cn(
          "flex h-full w-full flex-col justify-between bg-navy-50 p-3 text-ink select-none overflow-hidden",
          className
        )}
      >
        {/* Top App Bar */}
        <div className="flex items-center justify-between border-b border-line pb-2">
          <span className="inline-flex items-center gap-1.5 font-display text-[11px] font-extrabold tracking-tight text-navy">
            <CommonwealthStar size={10} tone="red" />
            AU IPTV
          </span>
          <span className="rounded-[6px] bg-navy px-1.5 py-0.5 font-mono text-[9px] font-medium uppercase tracking-wider text-white">
            4K · LIVE
          </span>
        </div>

        {/* Featured Mobile Player Card */}
        <div className="my-2 rounded-control bg-navy p-3 text-white">
          <div className="flex items-center justify-between gap-1">
            <span className="inline-flex items-center gap-1 font-mono text-[8px] uppercase tracking-wider text-white/80">
              <span className="h-1.5 w-1.5 rounded-full bg-red" />
              {copy.badge}
            </span>
            <span className="font-mono text-[8px] uppercase text-white/70">
              EPG
            </span>
          </div>
          <p className="mt-1.5 font-display text-xs font-bold leading-snug text-white">
            Live Australian TV &amp; Sports
          </p>
          {/* Live Progress Bar */}
          <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-white/20">
            <div
              className={cn(
                "h-full w-full bg-red",
                animate && "animate-au-progress"
              )}
            />
          </div>
        </div>

        {/* Category Stack */}
        <div className="space-y-1.5">
          {CONTENT_TILES.slice(0, 3).map((tile) => (
            <div
              key={tile.category}
              className="flex items-center justify-between rounded-[8px] border border-line bg-white px-2.5 py-1.5"
            >
              <div className="min-w-0">
                <p className="truncate font-display text-[10px] font-bold text-navy">
                  {tile.category}
                </p>
                <p className="truncate font-mono text-[8px] uppercase tracking-wider text-ink-2">
                  {tile.meta}
                </p>
              </div>
              <span className="ml-2 h-2 w-2 shrink-0 rounded-full bg-red" />
            </div>
          ))}
        </div>

        {/* Bottom Format Strip */}
        <div className="mt-2 flex items-center justify-between border-t border-line pt-1.5 font-mono text-[8px] uppercase tracking-wider text-ink-2">
          <span>M3U · XTREAM</span>
          <span className="text-navy font-semibold">NBN READY</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex h-full w-full flex-col justify-between bg-navy-50 text-ink select-none overflow-hidden",
        isCompact ? "p-3.5 sm:p-4" : "p-4 sm:p-5 md:p-6",
        className
      )}
    >
      {/* Top Broadcast Navigation Bar */}
      <div className="flex items-center justify-between gap-3 border-b border-line pb-2.5">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-[8px] bg-navy text-white">
            <CommonwealthStar size={12} tone="white" />
          </span>
          <span className="font-display text-xs sm:text-sm font-extrabold tracking-tight text-navy">
            AUSTRALIA <span className="text-red">IPTV</span>
          </span>
        </div>

        <div className="hidden sm:flex items-center gap-1.5">
          {NAV_TABS.map((tab, idx) => {
            const active = idx === copy.activeTab;
            return (
              <span
                key={tab}
                className={cn(
                  "rounded-[8px] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider",
                  active
                    ? "bg-navy text-white"
                    : "bg-white text-ink-2 border border-line"
                )}
              >
                {tab}
              </span>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5">
          <span className="rounded-[8px] border border-line bg-white px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-navy">
            M3U · XTREAM
          </span>
          <span className="rounded-[8px] bg-red px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-white">
            {copy.resolution}
          </span>
        </div>
      </div>

      {/* Featured Stage Banner (Flat Navy + Crisp Geometric Backdrop) */}
      <div
        className={cn(
          "relative my-3 overflow-hidden rounded-control bg-navy text-white",
          isCompact ? "p-3.5 sm:p-4" : "p-4 sm:p-5"
        )}
      >
        {/* Subtle Architectural Broadcast Grid Lines (Flat SVG, Zero Gradient) */}
        <svg
          viewBox="0 0 320 140"
          fill="none"
          className="pointer-events-none absolute right-0 top-0 h-full w-3/5 opacity-20"
          aria-hidden="true"
        >
          <circle cx="245" cy="70" r="54" stroke="#FFFFFF" strokeWidth="1.2" />
          <circle cx="245" cy="70" r="32" stroke="#FFFFFF" strokeWidth="1.2" />
          <line x1="160" y1="70" x2="320" y2="70" stroke="#FFFFFF" strokeWidth="1" />
          <line x1="245" y1="0" x2="245" y2="140" stroke="#FFFFFF" strokeWidth="1" />
        </svg>

        <div className="relative z-10 max-w-[78%]">
          <div className="inline-flex items-center gap-2 rounded-[6px] bg-navy-deep px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-white">
            <span className="h-1.5 w-1.5 rounded-full bg-red" />
            <span>{copy.badge}</span>
          </div>

          <p
            className={cn(
              "mt-2 font-display font-extrabold tracking-tight text-white leading-tight",
              isCompact ? "text-sm sm:text-base" : "text-base sm:text-xl"
            )}
          >
            {copy.title}
          </p>
          <p className="mt-1 text-[11px] sm:text-xs text-white/80 line-clamp-1">
            {copy.subtitle}
          </p>

          {/* Animated Playback Progress Bar */}
          <div className="mt-3 flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-[8px] bg-red px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-wider text-white">
              <span>▶</span>
              <span>STREAMING</span>
            </span>
            <div className="h-1.5 flex-1 max-w-[180px] overflow-hidden rounded-full bg-white/20">
              <div
                className={cn(
                  "h-full w-full bg-white",
                  animate && "animate-au-progress"
                )}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Category Tiles Rail */}
      <div className="overflow-hidden">
        <div className="mb-1.5 flex items-center justify-between">
          <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink-2">
            ORGANISED CHANNEL CATEGORIES
          </span>
          <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-navy">
            EPG SCHEDULE →
          </span>
        </div>

        <div
          className={cn(
            "grid grid-cols-3 sm:grid-cols-4 gap-2",
            animate && "animate-au-rail"
          )}
        >
          {CONTENT_TILES.slice(0, 4).map((tile) => {
            const isNavy = tile.surface === "navy";
            const isRed = tile.surface === "red";
            const isSoft = tile.surface === "soft";
            const isDark = isNavy || isRed;

            return (
              <div
                key={tile.category}
                className={cn(
                  "flex flex-col justify-between rounded-control p-2.5 border",
                  isNavy && "bg-navy text-white border-navy",
                  isRed && "bg-red text-white border-red",
                  isSoft && "bg-navy-100 text-navy border-line",
                  tile.surface === "white" && "bg-white text-ink border-line"
                )}
              >
                <div className="flex items-center justify-between gap-1 mb-2">
                  <span
                    className={cn(
                      "font-mono text-[8px] uppercase tracking-wider",
                      isDark ? "text-white/80" : "text-ink-2"
                    )}
                  >
                    {tile.meta}
                  </span>
                  <TileMotif motif={tile.motif} dark={isDark} />
                </div>
                <p
                  className={cn(
                    "font-display text-[11px] sm:text-xs font-bold leading-tight line-clamp-2",
                    isDark ? "text-white" : "text-navy"
                  )}
                >
                  {tile.category}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
