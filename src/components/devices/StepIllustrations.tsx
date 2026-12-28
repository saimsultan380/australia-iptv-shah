import React from "react";
import { cn } from "@/lib/cn";
import { CommonwealthStar } from "@/components/SouthernCross";

export interface StepScreenProps {
  step: 1 | 2 | 3 | 4;
  className?: string;
}

/**
 * Flat vector/HTML illustrations in strict Navy (#012169), Red (#E4002B),
 * White (#FFFFFF), and Soft Blue (#EEF2FA) for the 4 How-to-Buy steps.
 */
export function StepIllustration({ step, className }: StepScreenProps) {
  if (step === 1) {
    const tiers = [
      { dur: "1 Month", price: "$12", active: false },
      { dur: "3 Months", price: "$15", active: false },
      { dur: "6 Months", price: "$45", active: false },
      { dur: "12 Months", price: "$55", badge: "Best Annual Value", active: true },
    ];

    return (
      <div
        className={cn(
          "flex h-full w-full flex-col justify-between bg-navy-50 p-2.5 sm:p-5 select-none",
          className
        )}
      >
        <div className="flex items-center justify-between border-b border-line pb-1.5 sm:pb-2.5">
          <span className="font-mono text-[9px] sm:text-[11px] font-medium uppercase tracking-wider text-navy truncate">
            01 · SELECT YOUR IPTV PACKAGE
          </span>
          <span className="shrink-0 rounded-[6px] bg-navy px-1.5 py-0.5 font-mono text-[8px] sm:text-[9px] uppercase text-white">
            4 PLANS
          </span>
        </div>

        <div className="my-auto grid grid-cols-4 gap-1.5 sm:gap-2.5 py-1.5 sm:py-3">
          {tiers.map((tier) => (
            <div
              key={tier.dur}
              className={cn(
                "flex flex-col justify-between rounded-control p-1.5 sm:p-3 border",
                tier.active
                  ? "bg-white border-2 border-red shadow-float"
                  : "bg-white border-line"
              )}
            >
              <div>
                {tier.badge ? (
                  <span className="inline-block rounded-[5px] bg-red px-1 sm:px-1.5 py-0.5 font-mono text-[7px] sm:text-[8px] font-semibold uppercase text-white mb-1 leading-tight">
                    Best Value
                  </span>
                ) : (
                  <span className="inline-block font-mono text-[8px] sm:text-[9px] uppercase text-ink-2 mb-1">
                    PLAN
                  </span>
                )}
                <p className="font-display text-[10px] sm:text-xs font-semibold text-navy leading-tight">
                  {tier.dur}
                </p>
              </div>
              <p className="mt-1.5 sm:mt-3 font-display text-sm sm:text-xl font-bold tracking-tight text-navy">
                {tier.price}
              </p>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-line pt-1.5 sm:pt-2 font-mono text-[8.5px] sm:text-[10px] uppercase text-ink-2">
          <span>SELECTED: 12 MONTHS</span>
          <span className="font-semibold text-red">$4.58 / MO</span>
        </div>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div
        className={cn(
          "flex h-full w-full flex-col justify-between bg-navy-50 p-2.5 sm:p-5 select-none",
          className
        )}
      >
        <div className="flex items-center justify-between border-b border-line pb-1.5 sm:pb-2.5">
          <span className="font-mono text-[9px] sm:text-[11px] font-medium uppercase tracking-wider text-navy truncate">
            02 · COMPLETE YOUR IPTV ORDER
          </span>
          <span className="shrink-0 rounded-[6px] bg-red px-1.5 py-0.5 font-mono text-[8px] sm:text-[9px] uppercase text-white">
            ORDER SUMMARY
          </span>
        </div>

        <div className="my-auto mx-auto w-full max-w-md rounded-frame border border-line bg-white p-2.5 sm:p-4">
          <div className="flex items-center justify-between border-b border-line pb-2 sm:pb-3">
            <div>
              <p className="font-mono text-[8.5px] sm:text-[10px] uppercase tracking-wider text-ink-2">
                SUBSCRIPTION PACKAGE
              </p>
              <p className="font-display text-xs sm:text-sm font-bold text-navy">
                12 Months IPTV Subscription
              </p>
            </div>
            <span className="font-display text-lg sm:text-xl font-bold text-navy">
              $55
            </span>
          </div>

          <div className="mt-2 sm:mt-3 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1 font-mono text-[8.5px] sm:text-[10px] uppercase text-ink-2">
              <CommonwealthStar size={10} tone="red" />
              Confirmed
            </span>
            <span className="rounded-[7px] bg-red px-2.5 py-1 font-display text-[10.5px] sm:text-xs font-semibold text-white">
              Confirm Order →
            </span>
          </div>
        </div>

        <div className="border-t border-line pt-1.5 sm:pt-2 font-mono text-[8.5px] sm:text-[10px] uppercase text-ink-2">
          DIRECT ACTIVATION QUEUE · AUSTRALIA IPTV
        </div>
      </div>
    );
  }

  if (step === 3) {
    return (
      <div
        className={cn(
          "flex h-full w-full flex-col justify-between bg-navy p-4 sm:p-6 text-white select-none",
          className
        )}
      >
        <div className="flex items-center justify-between border-b border-white/15 pb-2.5">
          <span className="label-mono text-white">
            03 · RECEIVE YOUR IPTV CREDENTIALS
          </span>
          <span className="rounded-[6px] bg-red px-2 py-0.5 font-mono text-[9px] uppercase text-white">
            CREDENTIALS READY
          </span>
        </div>

        <div className="my-auto mx-auto w-full max-w-md rounded-frame bg-white p-4 text-ink">
          <div className="flex items-center justify-between mb-3">
            <span className="font-display text-sm font-extrabold text-navy">
              M3U &amp; Xtream Codes Login
            </span>
            <span className="rounded-[6px] bg-navy-50 px-2 py-0.5 font-mono text-[9px] font-semibold uppercase text-navy">
              ACTIVE
            </span>
          </div>

          <div className="space-y-2 font-mono text-[10px]">
            <div className="flex items-center justify-between rounded-[8px] bg-navy-50 px-3 py-1.5">
              <span className="text-ink-2">FORMAT</span>
              <span className="font-semibold text-navy">M3U URL / XTREAM CODES</span>
            </div>
            <div className="flex items-center justify-between rounded-[8px] bg-navy-50 px-3 py-1.5">
              <span className="text-ink-2">LOGIN ID</span>
              <span className="font-semibold text-navy">AU-SUBSCRIBER-KEY</span>
            </div>
            <div className="flex items-center justify-between rounded-[8px] bg-navy-50 px-3 py-1.5">
              <span className="text-ink-2">PASSCODE</span>
              <span className="font-semibold text-red">••••••••••••</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/15 pt-2 font-mono text-[10px] uppercase text-white/75">
          <span>CONFIGURATION INSTRUCTIONS INCLUDED</span>
          <span>SETUP ASSISTANCE</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex h-full w-full flex-col justify-between bg-navy-50 p-4 sm:p-6 select-none",
        className
      )}
    >
      <div className="flex items-center justify-between border-b border-line pb-2.5">
        <span className="label-mono text-navy">
          04 · INSTALL, CONNECT &amp; START STREAMING
        </span>
        <span className="rounded-[6px] bg-red px-2 py-0.5 font-mono text-[9px] uppercase text-white">
          PLAYLIST LOADED
        </span>
      </div>

      <div className="my-auto grid grid-cols-[1fr_76px] gap-4 items-center py-2">
        {/* Connected Live Stream Card */}
        <div className="rounded-frame bg-navy p-4 text-white">
          <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-wider text-white/80">
            <span className="h-2 w-2 rounded-full bg-red" />
            <span>CONNECTED · HD / FULL HD / 4K</span>
          </div>
          <p className="mt-2 font-display text-base sm:text-lg font-extrabold text-white">
            Live TV, Sports, Movies &amp; Series
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5 font-mono text-[9px] uppercase">
            <span className="rounded-[6px] bg-white/15 px-2 py-0.5">TiviMate</span>
            <span className="rounded-[6px] bg-white/15 px-2 py-0.5">Smarters Pro</span>
            <span className="rounded-[6px] bg-white/15 px-2 py-0.5">IBO Player</span>
          </div>
        </div>

        {/* Flat Vector TV Remote */}
        <svg
          viewBox="0 0 64 132"
          className="h-28 w-16 mx-auto"
          fill="none"
          aria-hidden="true"
        >
          <rect x="6" y="4" width="52" height="124" rx="14" fill="#012169" />
          <circle cx="32" cy="22" r="5" fill="#E4002B" />
          <circle cx="32" cy="52" r="14" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="32" cy="52" r="5" fill="#FFFFFF" />
          <rect x="16" y="78" width="13" height="7" rx="2" fill="#EEF2FA" />
          <rect x="35" y="78" width="13" height="7" rx="2" fill="#EEF2FA" />
          <rect x="16" y="91" width="13" height="7" rx="2" fill="#EEF2FA" />
          <rect x="35" y="91" width="13" height="7" rx="2" fill="#EEF2FA" />
          <rect x="16" y="106" width="32" height="8" rx="3" fill="#E4002B" />
        </svg>
      </div>

      <div className="border-t border-line pt-2 font-mono text-[10px] uppercase text-navy font-semibold">
        ★ STREAMING READY ACROSS COMPATIBLE DEVICES
      </div>
    </div>
  );
}
