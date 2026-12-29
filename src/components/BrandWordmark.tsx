import Image from "next/image";
import { cn } from "@/lib/cn";

export interface BrandWordmarkProps {
  onDark?: boolean;
  className?: string;
}

export function BrandWordmark({
  onDark = false,
  className,
}: BrandWordmarkProps) {
  return (
    <span
      className={cn("inline-flex items-center gap-2 select-none", className)}
    >
      <span
        className={cn(
          "inline-flex size-9 sm:size-10 shrink-0 items-center justify-center rounded-lg p-1",
          onDark ? "bg-white" : "bg-navy-50/60"
        )}
        aria-hidden="true"
      >
        <Image
          src="/images/australia-iptv-flag-mark.png"
          alt=""
          width={32}
          height={32}
        />
      </span>

      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display whitespace-nowrap text-[17px] sm:text-[19px] font-bold tracking-tight",
            onDark ? "text-white" : "text-navy"
          )}
        >
          AUSTRALIA <span className="text-red">IPTV</span>
        </span>
        <span
          className={cn(
            "font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.14em] mt-0.5",
            onDark ? "text-white/70" : "text-ink-2"
          )}
        >
          AU STREAMING SERVICE
        </span>
      </span>
    </span>
  );
}
