import React from "react";
import { cn } from "@/lib/cn";
import { AppScreenUI, type ScreenMode } from "./AppScreenUI";

export interface LaptopFrameProps {
  mode?: ScreenMode;
  animate?: boolean;
  className?: string;
  label?: string;
}

export function LaptopFrame({
  mode = "home",
  animate = true,
  className,
  label = "Australia IPTV laptop player preview",
}: LaptopFrameProps) {
  return (
    <div
      className={cn("w-full max-w-xl select-none", className)}
      role="img"
      aria-label={label}
    >
      {/* Screen Lid */}
      <div className="mx-auto w-[92%] rounded-t-frame border-2 border-b-0 border-navy-deep bg-navy-deep p-2 pb-2.5 shadow-device">
        <div className="mx-auto mb-1.5 h-1.5 w-1.5 rounded-full bg-white/30" />
        <div className="aspect-[16/10] w-full overflow-hidden rounded-[11px] bg-navy-50">
          <AppScreenUI mode={mode} density="laptop" animate={animate} />
        </div>
      </div>

      {/* Base Deck */}
      <div className="relative h-3.5 w-full rounded-b-control border border-navy-deep bg-navy-100">
        <div className="mx-auto h-1.5 w-16 rounded-b-[6px] bg-navy" />
      </div>
    </div>
  );
}
