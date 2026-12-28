import React from "react";
import { cn } from "@/lib/cn";

function buildStarPoints(
  cx: number,
  cy: number,
  points: 5 | 7,
  rOuter: number,
  rInnerRatio?: number
): string {
  const ratio = rInnerRatio ?? (points === 7 ? 4 / 9 : 0.382);
  const rInner = rOuter * ratio;
  const totalVertices = points * 2;
  const coords: string[] = [];

  for (let i = 0; i < totalVertices; i++) {
    const angle = -Math.PI / 2 + (i * Math.PI) / points;
    const r = i % 2 === 0 ? rOuter : rInner;
    const x = (cx + r * Math.cos(angle)).toFixed(2);
    const y = (cy + r * Math.sin(angle)).toFixed(2);
    coords.push(`${x},${y}`);
  }

  return coords.join(" ");
}

export interface StarSpec {
  id: "gamma" | "beta" | "delta" | "epsilon" | "alpha";
  name: string;
  cx: number;
  cy: number;
  points: 5 | 7;
  rOuter: number;
}

/**
 * Official Australian Flag Crux proportions mapped onto a 240×320 canvas:
 * Four 7-point stars (inner radius 4/9 of outer) + one smaller 5-point star (Epsilon Crucis).
 */
export const CRUX_STARS: readonly StarSpec[] = [
  { id: "gamma", name: "Gamma Crucis", cx: 120, cy: 38, points: 7, rOuter: 17 },
  { id: "beta", name: "Beta Crucis", cx: 46, cy: 142, points: 7, rOuter: 17 },
  { id: "delta", name: "Delta Crucis", cx: 196, cy: 120, points: 7, rOuter: 17 },
  {
    id: "epsilon",
    name: "Epsilon Crucis",
    cx: 158,
    cy: 184,
    points: 5,
    rOuter: 10.5,
  },
  { id: "alpha", name: "Alpha Crucis", cx: 120, cy: 282, points: 7, rOuter: 18 },
] as const;

const CONSTELLATION_LINES: ReadonlyArray<{
  id: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  dashed?: boolean;
}> = [
  // Primary Crux cross axes
  { id: "axis-v", x1: 120, y1: 38, x2: 120, y2: 282 },
  { id: "axis-h", x1: 46, y1: 142, x2: 196, y2: 120 },
  // Outer kite perimeter
  { id: "kite-nw", x1: 120, y1: 38, x2: 46, y2: 142, dashed: true },
  { id: "kite-ne", x1: 120, y1: 38, x2: 196, y2: 120, dashed: true },
  { id: "kite-sw", x1: 46, y1: 142, x2: 120, y2: 282, dashed: true },
  { id: "kite-se1", x1: 196, y1: 120, x2: 158, y2: 184, dashed: true },
  { id: "kite-se2", x1: 158, y1: 184, x2: 120, y2: 282, dashed: true },
];

export type StarTone = "white" | "navy" | "red";

const TONE_MAP: Record<
  StarTone,
  {
    fill: string;
    line: string;
    inactiveStroke: string;
    highlightFill: string;
  }
> = {
  white: {
    fill: "var(--star)",
    line: "rgba(255, 255, 255, 0.24)",
    inactiveStroke: "rgba(255, 255, 255, 0.32)",
    highlightFill: "var(--red)",
  },
  navy: {
    fill: "var(--navy)",
    line: "rgba(1, 33, 105, 0.18)",
    inactiveStroke: "rgba(1, 33, 105, 0.26)",
    highlightFill: "var(--red)",
  },
  red: {
    fill: "var(--red)",
    line: "rgba(228, 0, 43, 0.22)",
    inactiveStroke: "rgba(228, 0, 43, 0.3)",
    highlightFill: "var(--navy)",
  },
};

export interface SouthernCrossProps {
  tone?: StarTone;
  showLines?: boolean;
  animateLinesOnLoad?: boolean;
  /**
   * Number of illuminated stars (0..5) for progressive step tracking.
   * Defaults to 5 (all stars solid).
   */
  activeStars?: number;
  /** Highlights the most recently lit star in flag red when progressing */
  accentLatestStar?: boolean;
  showCoordinates?: boolean;
  className?: string;
  ariaLabel?: string;
}

export function SouthernCross({
  tone = "white",
  showLines = false,
  animateLinesOnLoad = false,
  activeStars = 5,
  accentLatestStar = false,
  showCoordinates = false,
  className,
  ariaLabel,
}: SouthernCrossProps) {
  const palette = TONE_MAP[tone];
  const clampedActive = Math.max(0, Math.min(5, activeStars));

  return (
    <svg
      viewBox="0 0 240 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("select-none", className)}
      role={ariaLabel ? "img" : "presentation"}
      aria-label={ariaLabel}
      aria-hidden={ariaLabel ? undefined : true}
    >
      {showLines && (
        <g>
          {CONSTELLATION_LINES.map((seg) => (
            <line
              key={seg.id}
              x1={seg.x1}
              y1={seg.y1}
              x2={seg.x2}
              y2={seg.y2}
              stroke={palette.line}
              strokeWidth={seg.dashed ? 1 : 1.25}
              strokeDasharray={
                animateLinesOnLoad
                  ? undefined
                  : seg.dashed
                    ? "3 4"
                    : undefined
              }
              pathLength={1}
              data-crux-line=""
              className={cn(animateLinesOnLoad && "animate-crux-line")}
            />
          ))}
        </g>
      )}

      {CRUX_STARS.map((star, index) => {
        const isLit = index < clampedActive;
        const isLatest =
          accentLatestStar && isLit && index === clampedActive - 1;
        const polygonPoints = buildStarPoints(
          star.cx,
          star.cy,
          star.points,
          star.rOuter
        );

        return (
          <g key={star.id} data-crux-star={star.id}>
            {showCoordinates && (
              <circle
                cx={star.cx}
                cy={star.cy}
                r={star.rOuter + 7}
                stroke={palette.line}
                strokeWidth={1}
              />
            )}
            <polygon
              points={polygonPoints}
              fill={
                isLit
                  ? isLatest
                    ? palette.highlightFill
                    : palette.fill
                  : "transparent"
              }
              stroke={isLit ? "none" : palette.inactiveStroke}
              strokeWidth={isLit ? 0 : 1.5}
              className="transition-colors duration-300"
            />
          </g>
        );
      })}
    </svg>
  );
}

export interface CommonwealthStarProps {
  points?: 5 | 7;
  size?: number;
  tone?: "navy" | "red" | "white" | "current";
  className?: string;
}

/**
 * Single crisp geometric 7-point (or 5-point) flat star for section indexes,
 * marquee separators, FAQ markers, and checklist bullets.
 */
export function CommonwealthStar({
  points = 7,
  size = 14,
  tone = "current",
  className,
}: CommonwealthStarProps) {
  const polygonPoints = buildStarPoints(12, 12, points, 11);
  const fillColor =
    tone === "navy"
      ? "var(--navy)"
      : tone === "red"
        ? "var(--red)"
        : tone === "white"
          ? "var(--white)"
          : "currentColor";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("inline-block shrink-0", className)}
      aria-hidden="true"
    >
      <polygon points={polygonPoints} fill={fillColor} />
    </svg>
  );
}

/**
 * Structural motif: thin red horizontal rule terminating in a crisp 7-point star.
 */
export function StarRule({
  onDark = false,
  className,
}: {
  onDark?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn("flex items-center gap-3", className)}
      aria-hidden="true"
    >
      <span
        className={cn(
          "h-px flex-1",
          onDark ? "bg-white/20" : "bg-red/35"
        )}
      />
      <CommonwealthStar
        size={13}
        tone={onDark ? "white" : "red"}
      />
    </div>
  );
}
