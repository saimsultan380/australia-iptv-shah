"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/cn";
import { HOW_TO_BUY_CONTENT } from "@/lib/siteContent";
import { getWhatsAppUrl } from "@/lib/legal";
import { SectionHeader } from "@/components/SectionHeader";
import { Button } from "@/components/Button";

gsap.registerPlugin(ScrollTrigger);

export function HowToBuySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinWrapRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !pinWrapRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const stepCards = gsap.utils.toArray<HTMLElement>(
        "[data-howto-step]",
        sectionRef.current
      );

      stepCards.forEach((card, index) => {
        ScrollTrigger.create({
          trigger: card,
          start: "top 58%",
          end: "bottom 58%",
          onEnter: () => setActiveIndex(index),
          onEnterBack: () => setActiveIndex(index),
        });
      });
    });

    return () => {
      mm.revert();
    };
  }, []);

  const currentStep = HOW_TO_BUY_CONTENT.steps[activeIndex];

  return (
    <section id="how-to-buy" ref={sectionRef} className="section-pad bg-white">
      <div className="container-au">
        {/* Intro Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12 lg:mb-16">
          <div className="lg:col-span-7">
            <SectionHeader label="Quick 4-Step Setup" />
            <h2 data-reveal="heading" className="heading-section text-navy">
              How to <span className="text-red">Buy</span> an IPTV Subscription
              in Australia
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="copy-lead text-ink-2">{HOW_TO_BUY_CONTENT.intro}</p>
          </div>
        </div>

        {/* Desktop Sticky / Pinned Choreography + Mobile Stacked Sequence */}
        <div
          ref={pinWrapRef}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
        >
          <div className="mx-auto w-full max-w-[680px] lg:order-last lg:col-span-7 lg:sticky lg:top-28">
            <Image
              src="/images/iptv-setup-guide.webp"
              alt="A phone with a setup confirmation checkmark beside a TV showing a surfer at sunrise."
              width={1280}
              height={960}
              sizes="(min-width: 1280px) 680px, (min-width: 1024px) 54vw, (min-width: 760px) 680px, 92vw"
              className="h-auto w-full object-contain lg:max-h-[min(510px,58svh)]"
            />
            <div className="mt-5 hidden flex-wrap items-center justify-between gap-4 rounded-frame border border-line bg-navy-50 px-5 py-4 lg:flex">
              <div>
                <p className="label-mono text-red">Step {currentStep.numeral} of 04</p>
                <p className="font-display text-base font-semibold text-navy">
                  {currentStep.titleOnly}
                </p>
              </div>
              <div className="flex items-center gap-1.5" role="group" aria-label="Setup steps">
                {HOW_TO_BUY_CONTENT.steps.map((step, idx) => (
                  <button
                    key={step.numeral}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={step.heading}
                    aria-pressed={idx === activeIndex}
                    className={cn(
                      "h-9 w-9 rounded-control font-mono text-xs font-semibold",
                      idx === activeIndex
                        ? "bg-navy text-white"
                        : "border border-line bg-white text-navy hover:bg-navy-100"
                    )}
                  >
                    {step.numeral}
                  </button>
                ))}
              </div>
            </div>
          </div>
          {/* Left Column: Huge Step Numerals & Verbatim Step Copy */}
          <div className="lg:col-span-5 space-y-6 lg:space-y-12">
            {HOW_TO_BUY_CONTENT.steps.map((step, idx) => {
              const isCurrent = idx === activeIndex;

              return (
                <article
                  key={step.numeral}
                  data-howto-step=""
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    "cursor-pointer rounded-frame border p-6 sm:p-8 transition-all duration-200",
                    isCurrent
                      ? "border-navy bg-navy-50 shadow-card-hover"
                      : "border-line bg-white hover:bg-navy-50/50"
                  )}
                >
                  <div className="flex items-baseline justify-between gap-4 mb-3">
                    <span
                      className={cn(
                        "numeral-display transition-colors",
                        isCurrent ? "text-red" : "text-navy"
                      )}
                      style={{ fontSize: "var(--text-numeral-lg)" }}
                      aria-hidden="true"
                    >
                      {step.numeral}
                    </span>
                    <span className="label-mono text-ink-2">
                      STEP {step.numeral} OF 04
                    </span>
                  </div>

                  <h3 className="heading-card text-navy">
                    {step.heading}
                  </h3>
                  <p className="mt-2 text-[14.5px] sm:text-[15px] leading-relaxed text-ink-2">
                    {step.description}
                  </p>

                </article>
              );
            })}

            <div className="pt-1 flex flex-wrap gap-2.5">
              <Button variant="primary" size="md" href="#pricing">
                {HOW_TO_BUY_CONTENT.primaryCta}
              </Button>
              <Button
                variant="outline-navy"
                size="md"
                href={getWhatsAppUrl(
                  "Hi, I need setup assistance for Australia IPTV."
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                {HOW_TO_BUY_CONTENT.secondaryCta}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
