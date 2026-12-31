"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/cn";
import {
  DEVICES_CONTENT,
  type DeviceCategoryKey,
} from "@/lib/siteContent";
import { SectionHeader } from "@/components/SectionHeader";
import { CommonwealthStar } from "@/components/SouthernCross";
import { Button } from "@/components/Button";
import { INSTALLATION_ROUTE } from "@/lib/seo";

const DEVICE_TABS: ReadonlyArray<{
  key: DeviceCategoryKey;
  label: string;
  count: number;
}> = [
  { key: "all", label: "All Devices", count: 21 },
  { key: "smart-tv", label: "Smart TVs", count: 7 },
  { key: "streaming-boxes", label: "Firestick & Boxes", count: 6 },
  { key: "apple-mobile", label: "Apple & Mobile", count: 3 },
  { key: "pc-iptv-boxes", label: "PC & Set-Top", count: 5 },
];

export function DevicesSection() {
  const [activeTab, setActiveTab] = useState<DeviceCategoryKey>("all");

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const dir = e.key === "ArrowRight" ? 1 : -1;
    const nextIdx = (idx + dir + DEVICE_TABS.length) % DEVICE_TABS.length;
    setActiveTab(DEVICE_TABS[nextIdx].key);
  };

  return (
    <section id="devices" className="section-pad bg-white">
      <div className="container-au">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left sticky column: heading, copy, device lineup and CTAs */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div>
              <SectionHeader label="Compatible Devices" />
              <h2 data-reveal="heading" className="heading-section text-navy">
                AU IPTV <span className="text-red">Compatible</span> Devices &amp;
                Recommended IPTV Players
              </h2>
            </div>

            <p className="copy-lead text-ink-2">{DEVICES_CONTENT.intro}</p>

            <div className="space-y-3 border-t border-line bg-white pt-4">
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                <span className="label-mono text-navy">
                  PLATFORM PREVIEW
                </span>
                <span className="label-mono text-red">
                  M3U · XTREAM CODES
                </span>
              </div>

              <Image
                src="/images/iptv-compatible-devices.webp"
                alt="A desktop monitor, laptop, tablet and phone displaying Sydney Harbour, Australian football, coastal scenery and a concert."
                width={1200}
                height={800}
                sizes="(min-width: 1400px) 530px, (min-width: 1024px) 38vw, (min-width: 640px) 576px, 92vw"
                className="mx-auto h-auto w-full max-w-xl"
              />
            </div>

            <div className="flex flex-wrap gap-2.5">
              <Button variant="primary" size="md" href={INSTALLATION_ROUTE.href}>
                {DEVICES_CONTENT.primaryCta}
              </Button>
              <Button variant="outline-navy" size="md" href="#device-directory">
                {DEVICES_CONTENT.secondaryCta}
              </Button>
            </div>
          </div>

          {/* Right Column: Tabbed Explorer + Complete Crawl-Safe 21-Row Directory */}
          <div id="device-directory" className="lg:col-span-7 space-y-6">
            {/* Accessible Tab Bar */}
            <div
              role="tablist"
              aria-label="Filter compatible devices by platform"
              className="flex flex-wrap gap-2 rounded-frame border border-line bg-white p-2"
            >
              {DEVICE_TABS.map((tab, idx) => {
                const selected = activeTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    aria-controls="device-table-panel"
                    onClick={() => setActiveTab(tab.key)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    className={cn(
                      "relative h-9 rounded-control px-3 py-1.5 font-sans text-[13px] font-semibold transition-colors",
                      selected
                        ? "text-white"
                        : "text-navy hover:bg-navy-100/80"
                    )}
                  >
                    {selected && (
                      <motion.span
                        layoutId="active-device-tab"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-control bg-navy"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-2">
                      <span>{tab.label}</span>
                      <span
                        className={cn(
                          "rounded-[6px] px-1.5 py-0.5 font-mono text-[10px]",
                          selected
                            ? "bg-red text-white"
                            : "bg-white text-ink-2 border border-line"
                        )}
                      >
                        {tab.count}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Crawlable Table — Every Single Row Remains in the DOM */}
            <div
              id="device-table-panel"
              role="tabpanel"
              className="overflow-hidden rounded-frame border border-line bg-white"
            >
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left">
                  <thead className="bg-navy text-white">
                    <tr>
                      {DEVICES_CONTENT.columns.map((col) => (
                        <th
                          key={col}
                          scope="col"
                          className="px-4 sm:px-5 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-wider"
                        >
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {DEVICES_CONTENT.rows.map((row) => {
                      const matches =
                        activeTab === "all" || row.category === activeTab;

                      return (
                        <tr
                          key={row.device}
                          className={cn(
                            "transition-colors hover:bg-navy-50/70",
                            !matches && "hidden"
                          )}
                        >
                          <td className="px-4 sm:px-5 py-3.5 font-display text-[15px] font-semibold text-navy">
                            <span className="inline-flex items-center gap-2">
                              <CommonwealthStar size={11} tone="red" />
                              <span>{row.device}</span>
                            </span>
                          </td>
                          <td className="px-4 sm:px-5 py-3.5 text-[14px] sm:text-[14.5px] text-ink-2">
                            {row.players}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
