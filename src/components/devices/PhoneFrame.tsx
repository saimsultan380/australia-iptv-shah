import React from "react";
import { cn } from "@/lib/cn";
import { AppScreenUI, type ScreenMode } from "./AppScreenUI";

export interface PhoneFrameProps {
  mode?: ScreenMode;
  animate?: boolean;
  className?: string;
  label?: string;
}

export function PhoneFrame({
  mode = "home",
  animate = true,
  className,
  label = "Australia IPTV smartphone player preview",
}: PhoneFrameProps) {
  return (
    <div
      className={cn(
        "w-44 sm:w-52 rounded-frame border-2 border-navy-deep bg-navy-deep p-2 shadow-device select-none",
        className
      )}
      role="img"
      aria-label={label}
    >
      {/* Top Speaker Capsule */}
      <div className="mx-auto mb-1.5 h-1 w-10 rounded-full bg-white/25" />

      {/* Mobile Screen */}
      <div className="aspect-[9/17] w-full overflow-hidden rounded-[13px] bg-navy-50">
        <AppScreenUI mode={mode} density="phone" animate={animate} />
      </div>

      {/* Bottom Gesture Bar */}
      <div className="mx-auto mt-1.5 h-1 w-14 rounded-full bg-white/30" />
    </div>
  );
}
