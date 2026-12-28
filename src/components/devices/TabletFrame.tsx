import React from "react";
import { cn } from "@/lib/cn";
import { AppScreenUI, type ScreenMode } from "./AppScreenUI";

export interface TabletFrameProps {
  mode?: ScreenMode;
  animate?: boolean;
  className?: string;
  label?: string;
}

export function TabletFrame({
  mode = "sports",
  animate = true,
  className,
  label = "Australia IPTV tablet player preview",
}: TabletFrameProps) {
  return (
    <div
      className={cn(
        "w-full max-w-md rounded-frame border-2 border-navy-deep bg-navy-deep p-2.5 shadow-device select-none",
        className
      )}
      role="img"
      aria-label={label}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[13px] bg-navy-50">
        <AppScreenUI mode={mode} density="tablet" animate={animate} />
      </div>
    </div>
  );
}
