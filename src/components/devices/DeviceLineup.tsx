import React from "react";
import { cn } from "@/lib/cn";
import { TvFrame } from "./TvFrame";
import { LaptopFrame } from "./LaptopFrame";
import { TabletFrame } from "./TabletFrame";
import { PhoneFrame } from "./PhoneFrame";

export interface DeviceLineupProps {
  animate?: boolean;
  className?: string;
}

/**
 * Grouped 4-device studio scene: Smart TV + Laptop + Tablet + Smartphone,
 * staged with crisp depth and neutral navy-tinted shadows.
 */
export function DeviceLineup({ animate = true, className }: DeviceLineupProps) {
  return (
    <div
      className={cn(
        "relative mx-auto w-full max-w-[760px] pt-2 pb-14 sm:pb-20",
        className
      )}
    >
      {/* Anchor Smart TV (Back Center) */}
      <div className="mx-auto w-[92%] sm:w-[84%]">
        <TvFrame mode="home" animate={animate} />
      </div>

      {/* Foreground Laptop (Bottom Left) */}
      <div className="relative z-10 -mt-12 sm:-mt-20 w-[62%] sm:w-[52%]">
        <LaptopFrame mode="sports" animate={animate} />
      </div>

      {/* Foreground Tablet (Bottom Right) */}
      <div className="absolute right-6 sm:right-10 bottom-5 sm:bottom-6 z-10 w-[40%] sm:w-[34%]">
        <TabletFrame mode="4k" animate={animate} />
      </div>

      {/* Foreground Smartphone (Far Right Front) */}
      <div className="absolute right-0 bottom-0 z-20 w-[23%] min-w-[96px] max-w-[138px]">
        <PhoneFrame
          mode="home"
          animate={animate}
          className="w-full sm:w-full"
        />
      </div>
    </div>
  );
}
