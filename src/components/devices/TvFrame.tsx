import React from "react";
import { cn } from "@/lib/cn";
import { AppScreenUI, type ScreenMode } from "./AppScreenUI";

export interface TvFrameProps {
  mode?: ScreenMode;
  animate?: boolean;
  showStand?: boolean;
  children?: React.ReactNode;
  className?: string;
  label?: string;
}

/**
 * Thin-bezel Smart TV hardware frame with architectural pedestal stand.
 * Built 100% in HTML/CSS with neutral navy-tinted depth.
 */
export function TvFrame({
  mode = "home",
  animate = true,
  showStand = true,
  children,
  className,
  label = "Australia IPTV Smart TV interface preview",
}: TvFrameProps) {
  return (
    <div
      className={cn("w-full select-none", className)}
      role="img"
      aria-label={label}
    >
      {/* Outer Thin Bezel */}
      <div className="relative rounded-frame border-2 border-navy-deep bg-navy-deep p-2 sm:p-2.5 shadow-device">
        {/* Inner 16:10 / 16:9 Screen Viewport */}
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[13px] bg-navy-50">
          {children ?? <AppScreenUI mode={mode} density="tv" animate={animate} />}
        </div>

        {/* Bottom Chin Status Indicator */}
        <div className="mt-1.5 flex items-center justify-between px-2">
          <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-white/45">
            AU SMART TV
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-red" />
        </div>
      </div>

      {/* Minimal Architectural TV Stand */}
      {showStand && (
        <div className="mx-auto flex flex-col items-center" aria-hidden="true">
          <div className="h-3.5 w-16 bg-navy-deep" />
          <div className="h-2 w-44 sm:w-56 rounded-b-control bg-navy border-t border-white/15" />
        </div>
      )}
    </div>
  );
}
