"use client";

import React, { useState } from "react";
import { Minus, Plus } from "@phosphor-icons/react";
import { cn } from "@/lib/cn";
import { FAQ_CONTENT } from "@/lib/siteContent";
import { SectionHeader } from "@/components/SectionHeader";
import { CommonwealthStar, StarRule } from "@/components/SouthernCross";
import { Button } from "@/components/Button";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section-pad bg-white">
      <div className="container-au">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Column: Heading + Quick Action Card */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <div>
              <SectionHeader label="Questions & Answers" />
              <h2 data-reveal="heading" className="heading-section text-navy">
                Frequently Asked{" "}
                <span className="text-red">Questions</span> About IPTV Australia
              </h2>
            </div>

            <StarRule />

            <div className="rounded-frame border border-line bg-navy-50 p-5 space-y-3.5">
              <p className="label-mono text-navy">
                22 ANSWERS · SETUP &amp; PLANS
              </p>
              <div className="flex flex-wrap lg:flex-col gap-2">
                <Button size="sm" variant="primary" href="#free-trial">
                  Get IPTV Free Trial
                </Button>
                <Button size="sm" variant="outline-navy" href="#pricing">
                  Buy AU IPTV Subscription
                </Button>
              </div>
            </div>
          </div>

          {/* Right Column: All 22 Q&A Pairs (Answers Always Remain in DOM) */}
          <div className="lg:col-span-8 divide-y divide-line rounded-frame border border-line bg-white">
            {FAQ_CONTENT.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-answer-${idx + 1}`;
              const triggerId = `faq-trigger-${idx + 1}`;

              return (
                <div
                  key={item.question}
                  className={cn(
                    "transition-colors",
                    isOpen ? "bg-navy-50/55" : "bg-white hover:bg-navy-50/35"
                  )}
                >
                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() =>
                        setOpenIndex((prev) => (prev === idx ? null : idx))
                      }
                      className="flex w-full items-start justify-between gap-3.5 px-4 py-4 sm:px-6 sm:py-5 text-left"
                    >
                      <span className="flex items-start gap-2.5">
                        <CommonwealthStar
                          size={11}
                          tone="red"
                          className="mt-1.5"
                        />
                        <span className="font-display text-[15.5px] sm:text-[17.5px] font-semibold leading-snug tracking-tight text-navy">
                          {item.question}
                        </span>
                      </span>

                      <span
                        className={cn(
                          "mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-control border transition-colors",
                          isOpen
                            ? "border-red bg-red text-white"
                            : "border-line bg-navy-50 text-navy"
                        )}
                        aria-hidden="true"
                      >
                        {isOpen ? (
                          <Minus size={14} weight="regular" />
                        ) : (
                          <Plus size={14} weight="regular" />
                        )}
                      </span>
                    </button>
                  </h3>

                  {/* CSS Grid Row Collapse keeps every answer crawlable in SSR HTML */}
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    className={cn(
                      "grid transition-[grid-template-rows] duration-250 ease-out",
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="px-4 pb-5 pl-9 sm:px-6 sm:pb-6 sm:pl-11 text-[14.5px] sm:text-[15px] leading-relaxed text-ink-2 max-w-[68ch]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
