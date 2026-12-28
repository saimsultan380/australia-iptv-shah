import React from "react";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { cn } from "@/lib/cn";

export type ButtonVariant =
  | "primary"
  | "outline-navy"
  | "outline-white"
  | "ghost";

export interface ButtonProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant;
  size?: "sm" | "md" | "lg";
  withArrow?: boolean;
  placeholderAction?: string;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-red text-white border border-red hover:bg-red-hover hover:border-red-hover",
  "outline-navy":
    "bg-transparent text-navy border border-navy/85 hover:bg-navy hover:text-white hover:border-navy",
  "outline-white":
    "bg-transparent text-white border border-white/75 hover:bg-white hover:text-navy hover:border-white",
  ghost:
    "bg-navy-50 text-navy border border-line hover:bg-navy-100",
};

const SIZE_CLASSES: Record<"sm" | "md" | "lg", string> = {
  sm: "min-h-9 px-3.5 py-1.5 text-[13px] gap-1.5",
  md: "min-h-10 px-4 py-2 text-[13.5px] sm:text-[14px] gap-1.5",
  lg: "min-h-10 sm:min-h-11 px-4 sm:px-5 py-2 text-[13.5px] sm:text-[14.5px] gap-2",
};

export function Button({
  variant = "primary",
  size = "md",
  withArrow = true,
  placeholderAction,
  className,
  children,
  href = "#",
  ...props
}: ButtonProps) {
  return (
    <a
      href={href}
      data-placeholder-action={placeholderAction}
      className={cn(
        "group inline-flex items-center justify-center rounded-control font-sans font-semibold leading-tight tracking-[-0.005em] transition-all duration-200 active:scale-[0.98]",
        SIZE_CLASSES[size],
        VARIANT_CLASSES[variant],
        className
      )}
      {...props}
    >
      <span className="text-center">{children}</span>
      {withArrow && (
        <ArrowRight
          size={size === "sm" ? 13 : 14}
          weight="regular"
          className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      )}
    </a>
  );
}
