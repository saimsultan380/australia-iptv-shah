"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, Devices } from "@phosphor-icons/react";
import { cn } from "@/lib/cn";
import { PRICING_CONTENT } from "@/lib/siteContent";
import { getWhatsAppUrl } from "@/lib/legal";
import { SectionHeader } from "@/components/SectionHeader";
import { CommonwealthStar, SouthernCross } from "@/components/SouthernCross";
import { Button } from "@/components/Button";

type DeviceCount = 1 | 2 | 3;

interface DeviceTierPricing {
  label: string;
  connectionDetail: string;
  savingsPercent: string;
  annualPrice: string;
  annualMonthlyEq: string;
  plans: Record<
    "1-month" | "3-months" | "6-months" | "12-months",
    { price: string; monthlyEq: string }
  >;
}

/**
 * 1 Device uses 100% verbatim prices from content.md.
 * 2 & 3 Device tiers are multi-connection placeholder prices (marked via data-placeholder).
 */
const DEVICE_PRICING: Record<DeviceCount, DeviceTierPricing> = {
  1: {
    label: "1 Device",
    connectionDetail: "1 simultaneous connection",
    savingsPercent: "62%",
    annualPrice: "AUD 55",
    annualMonthlyEq: "AUD 4.58",
    plans: {
      "1-month": { price: "12", monthlyEq: "AUD 12.00" },
      "3-months": { price: "15", monthlyEq: "AUD 5.00" },
      "6-months": { price: "45", monthlyEq: "AUD 7.50" },
      "12-months": { price: "55", monthlyEq: "AUD 4.58" },
    },
  },
  2: {
    label: "2 Devices",
    connectionDetail: "2 simultaneous device connections",
    savingsPercent: "60%",
    annualPrice: "AUD 105",
    annualMonthlyEq: "AUD 8.75",
    plans: {
      "1-month": { price: "22", monthlyEq: "AUD 22.00" },
      "3-months": { price: "29", monthlyEq: "AUD 9.67" },
      "6-months": { price: "85", monthlyEq: "AUD 14.17" },
      "12-months": { price: "105", monthlyEq: "AUD 8.75" },
    },
  },
  3: {
    label: "3 Devices",
    connectionDetail: "3 simultaneous device connections",
    savingsPercent: "61%",
    annualPrice: "AUD 150",
    annualMonthlyEq: "AUD 12.50",
    plans: {
      "1-month": { price: "32", monthlyEq: "AUD 32.00" },
      "3-months": { price: "42", monthlyEq: "AUD 14.00" },
      "6-months": { price: "120", monthlyEq: "AUD 20.00" },
      "12-months": { price: "150", monthlyEq: "AUD 12.50" },
    },
  },
};

const DEVICE_COUNTS: readonly DeviceCount[] = [1, 2, 3];

export function PricingSection() {
  const [devices, setDevices] = useState<DeviceCount>(1);
  const activeTier = DEVICE_PRICING[devices];

  return (
    <section
      id="pricing"
      data-navy-expand=""
      className="band-navy section-pad-lg relative overflow-hidden bg-navy text-white"
    >
      {/* Quiet Background Constellation Accent */}
      <SouthernCross
        tone="white"
        className="pointer-events-none absolute -left-16 top-16 h-96 w-72 opacity-12 hidden xl:block"
      />

      <div className="container-au relative z-10">
        {/* Section Intro + 1 / 2 / 3 Device Toggle */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-3xl space-y-4">
            <div>
              <SectionHeader label="Subscription Plans" onDark />
              <h2 data-reveal="heading" className="heading-section text-white">
                {PRICING_CONTENT.h2}
              </h2>
            </div>
            <p className="copy-lead text-white/82 max-w-[64ch]">
              {PRICING_CONTENT.intro}
            </p>
          </div>

          {/* 1 / 2 / 3 Device Selector */}
          <div className="shrink-0">
            <div className="mb-2 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-white/75">
              <Devices size={14} weight="regular" aria-hidden="true" />
              <span>Select simultaneous devices</span>
            </div>
            <div
              role="radiogroup"
              aria-label="Number of simultaneous devices"
              className="inline-flex rounded-control border border-white/20 bg-navy-deep p-1"
            >
              {DEVICE_COUNTS.map((count) => {
                const selected = devices === count;
                return (
                  <button
                    key={count}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setDevices(count)}
                    className={cn(
                      "relative h-9 rounded-[8px] px-4 font-sans text-[13.5px] font-semibold transition-colors",
                      selected
                        ? "text-white"
                        : "text-white/75 hover:text-white"
                    )}
                  >
                    {selected && (
                      <motion.span
                        layoutId="pricing-device-pill"
                        transition={{
                          type: "spring",
                          stiffness: 440,
                          damping: 34,
                        }}
                        className="absolute inset-0 rounded-[8px] bg-red"
                      />
                    )}
                    <span className="relative z-10">
                      {count} {count === 1 ? "Device" : "Devices"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 4 Plan Cards — High-Contrast White Surfaces on Navy Band */}
        <div
          data-reveal-group=""
          data-placeholder={devices > 1 ? "multi-device-pricing" : undefined}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 items-stretch pt-2"
        >
          {PRICING_CONTENT.plans.map((plan) => {
            const isFeatured = Boolean(plan.featured);
            const planId = plan.id as keyof DeviceTierPricing["plans"];
            const currentPricing = activeTier.plans[planId];

            return (
              <article
                key={plan.id}
                data-reveal-item=""
                className={cn(
                  "relative flex flex-col justify-between rounded-frame bg-white p-6 sm:p-7 text-ink transition-all duration-200 hover:-translate-y-1.5 shadow-device",
                  isFeatured
                    ? "border-2 border-red xl:-mt-3 xl:pb-8"
                    : "border border-line"
                )}
              >
                <div>
                  {/* Top Badge + Device Connection Pill */}
                  <div className="flex items-center justify-between gap-2 min-h-[28px] mb-3">
                    {plan.badge ? (
                      <span className="inline-flex items-center gap-1.5 rounded-control bg-red px-2.5 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-white">
                        <CommonwealthStar size={10} tone="white" />
                        <span>{plan.badge}</span>
                      </span>
                    ) : (
                      <span className="label-mono text-ink-2">
                        AU IPTV PLAN
                      </span>
                    )}

                    <span
                      className={cn(
                        "rounded-[8px] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider",
                        isFeatured
                          ? "bg-red-50 text-red border border-red/25"
                          : "bg-navy-50 text-navy border border-line"
                      )}
                    >
                      {activeTier.label}
                    </span>
                  </div>

                  <h3 className="heading-card text-navy">
                    {plan.title}
                  </h3>

                  {/* Proportional Price Numeral */}
                  <div
                    data-reveal="numeral"
                    className="mt-4 mb-5 flex items-baseline gap-1.5 border-b border-line pb-5"
                  >
                    <span className="font-mono text-sm sm:text-base font-bold uppercase tracking-wider text-ink-2">
                      AUD
                    </span>
                    <span
                      className={cn(
                        "numeral-display",
                        isFeatured ? "text-red" : "text-navy"
                      )}
                      style={{ fontSize: "var(--text-numeral-lg)" }}
                    >
                      {currentPricing.price}
                    </span>
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-2">
                      {plan.pricePeriod}
                    </span>
                  </div>

                  {/* Feature List + Dynamic Connection Detail */}
                  <ul className="space-y-2.5 mb-7">
                    {devices > 1 && (
                      <li className="flex items-start gap-2.5 text-[14.5px] font-semibold text-navy">
                        <Check
                          size={16}
                          weight="regular"
                          className="mt-0.5 shrink-0 text-red"
                          aria-hidden="true"
                        />
                        <span>{activeTier.connectionDetail}</span>
                      </li>
                    )}

                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-[14.5px] text-ink"
                      >
                        <Check
                          size={16}
                          weight="regular"
                          className="mt-0.5 shrink-0 text-red"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button
                  variant={isFeatured ? "primary" : "outline-navy"}
                  size="md"
                  href={getWhatsAppUrl(
                    `Hi, I would like to buy ${plan.title} (${activeTier.label} – AUD ${currentPricing.price} ${plan.pricePeriod}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full"
                >
                  {plan.cta}
                </Button>
              </article>
            );
          })}
        </div>

        {/* Comparison Table — Smart Stacked Cards on Mobile (No Slider), Table on Desktop */}
        <div className="mt-14 rounded-frame border border-white/18 bg-navy-deep p-5 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <h3 className="heading-sub text-white">
              {PRICING_CONTENT.comparison.heading}
            </h3>
            <span className="label-mono text-white/70">
              {activeTier.label.toUpperCase()} · 4 DURATIONS
            </span>
          </div>

          {/* Mobile Smart Card List (< 640px — Zero Horizontal Slider) */}
          <div className="sm:hidden space-y-3">
            {PRICING_CONTENT.comparison.rows.map((row, idx) => {
              const isAnnual = idx === 3;
              const planKey = (
                ["1-month", "3-months", "6-months", "12-months"] as const
              )[idx];
              const tierPrice = activeTier.plans[planKey];

              return (
                <div
                  key={row.subscription}
                  className={cn(
                    "rounded-control border p-4 text-ink",
                    isAnnual
                      ? "border-red bg-red-50"
                      : "border-line bg-white"
                  )}
                >
                  <div className="flex items-center justify-between gap-2 border-b border-line pb-2.5">
                    <span className="inline-flex items-center gap-2 font-display text-[15.5px] font-bold text-navy">
                      {isAnnual && <CommonwealthStar size={11} tone="red" />}
                      <span>{row.subscription}</span>
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-ink-2">
                      {row.duration}
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-3">
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-wider text-ink-2">
                        {PRICING_CONTENT.comparison.columns[1]}
                      </span>
                      <span className="font-display text-lg font-bold text-navy">
                        AUD {tierPrice.price}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="block font-mono text-[10px] uppercase tracking-wider text-ink-2">
                        {PRICING_CONTENT.comparison.columns[2]}
                      </span>
                      <span
                        className={cn(
                          "font-mono text-sm font-semibold",
                          isAnnual ? "text-red" : "text-navy"
                        )}
                      >
                        {tierPrice.monthlyEq}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Desktop / Tablet Clean Table (>= 640px) */}
          <div className="hidden sm:block overflow-hidden rounded-control border border-white/15 bg-white text-ink">
            <table className="w-full border-collapse text-left">
              <thead className="sticky top-0 z-10 bg-navy-50 border-b border-line">
                <tr>
                  {PRICING_CONTENT.comparison.columns.map((col) => (
                    <th
                      key={col}
                      scope="col"
                      className="px-5 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-navy"
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {PRICING_CONTENT.comparison.rows.map((row, idx) => {
                  const isAnnual = idx === 3;
                  const planKey = (
                    ["1-month", "3-months", "6-months", "12-months"] as const
                  )[idx];
                  const tierPrice = activeTier.plans[planKey];

                  return (
                    <tr
                      key={row.subscription}
                      className={cn(
                        "transition-colors",
                        isAnnual
                          ? "bg-red-50/70 font-semibold"
                          : "hover:bg-navy-50/60"
                      )}
                    >
                      <td className="px-5 py-3.5 font-display text-[15px] font-semibold text-navy">
                        <span className="inline-flex items-center gap-2">
                          {isAnnual && <CommonwealthStar size={11} tone="red" />}
                          <span>{row.subscription}</span>
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-display text-base font-bold text-navy">
                        AUD {tierPrice.price}
                      </td>
                      <td
                        className={cn(
                          "px-5 py-3.5 font-mono text-[13.5px]",
                          isAnnual ? "text-red font-semibold" : "text-ink-2"
                        )}
                      >
                        {tierPrice.monthlyEq}
                      </td>
                      <td className="px-5 py-3.5 text-[14px] text-ink-2">
                        {row.duration}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* 12-Month Value Callout Banner */}
        <div className="mt-7 rounded-frame bg-white p-6 sm:p-8 text-ink shadow-device">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-3 flex items-baseline gap-3 lg:border-r lg:border-line lg:pr-6">
              <span
                data-reveal="numeral"
                className="numeral-display text-red"
                style={{ fontSize: "var(--text-numeral-xl)" }}
              >
                {activeTier.savingsPercent}
              </span>
              <span className="label-mono text-navy">
                MAX
                <br />
                SAVINGS
              </span>
            </div>

            <div className="lg:col-span-5 space-y-2">
              <h3 className="heading-sub text-navy">
                {PRICING_CONTENT.annualValue.heading}
              </h3>
              <p className="text-[14.5px] sm:text-[15.5px] text-ink-2">
                {devices === 1
                  ? PRICING_CONTENT.annualValue.body
                  : `Enjoy a full year of entertainment on ${activeTier.label.toLowerCase()} for just ${activeTier.annualPrice}. Our annual IPTV subscription offers the lowest monthly equivalent at approximately ${activeTier.annualMonthlyEq}, saving you up to ${activeTier.savingsPercent} compared with renewing the monthly package throughout the year.`}
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <Button
                variant="primary"
                size="md"
                href={getWhatsAppUrl(
                  `Hi, I would like to subscribe for 12 Months (${activeTier.label} – ${activeTier.annualPrice}).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="sm:whitespace-nowrap"
              >
                {devices === 1
                  ? PRICING_CONTENT.annualValue.cta
                  : `Subscribe for 12 Months – Only ${activeTier.annualPrice}`}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
