"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react";

import { LIVE_SPORTS_CONTENT } from "@/lib/siteContent";
import { SectionHeader } from "@/components/SectionHeader";
import { CommonwealthStar } from "@/components/SouthernCross";
import { Button } from "@/components/Button";

const sportImages: Record<
  (typeof LIVE_SPORTS_CONTENT.categories)[number]["code"],
  string
> = {
  "01": "/images/sports-afl.webp",
  "02": "/images/sports-rugby.webp",
  "03": "/images/sports-cricket.webp",
  "04": "/images/sports-soccer.webp",
  "05": "/images/sports-motorsport.webp",
  "06": "/images/sports-boxing.webp",
  "07": "/images/sports-basketball.webp",
  "08": "/images/sports-tennis.webp",
};

export function LiveSportsSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const pauseUntilRef = useRef(0);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let rafId = 0;
    let lastTime = performance.now();
    // Pixels per second for a calm, readable auto-slide
    const speedPxPerSec = 42;

    const tick = (now: number) => {
      const dt = Math.min(now - lastTime, 64);
      lastTime = now;

      if (!pausedRef.current && now >= pauseUntilRef.current && el) {
        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0) {
          el.scrollLeft += (speedPxPerSec * dt) / 1000;
          if (el.scrollLeft >= halfWidth) {
            el.scrollLeft -= halfWidth;
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const scrollTrack = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    // Pause auto-slide briefly so smooth scroll is never interrupted by rAF
    pauseUntilRef.current = performance.now() + 900;

    const halfWidth = el.scrollWidth / 2;
    if (direction === -1 && el.scrollLeft <= 10 && halfWidth > 0) {
      el.scrollLeft += halfWidth;
      requestAnimationFrame(() => {
        el.scrollBy({ left: -356, behavior: "smooth" });
      });
      return;
    }

    el.scrollBy({ left: direction * 356, behavior: "smooth" });
  };

  return (
    <section id="live-sports" className="section-pad bg-white">
      <div className="container-au">
        {/* Header Row + Manual Track Controls */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-10">
          <div className="lg:col-span-8 space-y-4">
            <div>
              <SectionHeader label="Live Sports Coverage" />
              <h2 data-reveal="heading" className="heading-section text-navy">
                Live <span className="text-red">Sports</span> IPTV Australia –
                AFL, NRL, Cricket, Football &amp; PPV Events
              </h2>
            </div>
            <p className="copy-lead text-ink-2 max-w-[66ch]">
              {LIVE_SPORTS_CONTENT.intro}
            </p>
          </div>

          <div className="lg:col-span-4 flex items-center lg:justify-end gap-2">
            <button
              type="button"
              onClick={() => scrollTrack(-1)}
              aria-label="Scroll sports categories left"
              className="inline-flex h-9 w-9 items-center justify-center rounded-control border border-navy/85 text-navy transition-colors hover:bg-navy hover:text-white"
            >
              <ArrowLeft size={16} weight="regular" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack(1)}
              aria-label="Scroll sports categories right"
              className="inline-flex h-9 w-9 items-center justify-center rounded-control border border-navy/85 text-navy transition-colors hover:bg-navy hover:text-white"
            >
              <ArrowRight size={16} weight="regular" />
            </button>
          </div>
        </div>

        {/* Auto-Sliding Sports Track (Zero Scrollbar / Scroller) */}
        <div
          ref={trackRef}
          onMouseEnter={() => {
            pausedRef.current = true;
          }}
          onMouseLeave={() => {
            pausedRef.current = false;
          }}
          onFocusCapture={() => {
            pausedRef.current = true;
          }}
          onBlurCapture={() => {
            pausedRef.current = false;
          }}
          onTouchStart={() => {
            pausedRef.current = true;
          }}
          onTouchEnd={() => {
            pausedRef.current = false;
          }}
          className="flex gap-5 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          {[0, 1].map((loopIndex) =>
            LIVE_SPORTS_CONTENT.categories.map((sport) => (
              <article
                key={`${loopIndex}-${sport.code}`}
                aria-hidden={loopIndex === 1 ? "true" : undefined}
                className="group w-[min(296px,85vw)] shrink-0 overflow-hidden rounded-frame border border-line bg-white sm:w-[336px]"
              >
                <div className="aspect-video overflow-hidden bg-navy-deep">
                  <Image
                    src={sportImages[sport.code]}
                    alt=""
                    width={800}
                    height={450}
                    sizes="(min-width: 640px) 336px, min(296px, 85vw)"
                    className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105"
                  />
                </div>
                <div className="border-t-2 border-red p-5 sm:p-6">
                  <h3 className="heading-card text-navy">{sport.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-ink-2 sm:text-[15px]">
                    {sport.description}
                  </p>
                </div>
              </article>
            ))
          )}
        </div>

        {/* Popular Australian & International Sports Channels Bar (Typographic Only — Zero Logos) */}
        <div className="mt-8 rounded-frame border border-line bg-navy-50 p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-2">
              <h3 className="heading-sub text-navy">
                {LIVE_SPORTS_CONTENT.popularChannels.heading}
              </h3>
              <p className="text-[14.5px] sm:text-[15.5px] text-ink-2">
                {LIVE_SPORTS_CONTENT.popularChannels.body}
              </p>

              {/* Typographic Broadcaster Chips */}
              <div className="pt-3 flex flex-wrap gap-2" aria-hidden="true">
                {LIVE_SPORTS_CONTENT.popularChannels.broadcasterTags.map(
                  (channel) => (
                    <span
                      key={channel}
                      className="inline-flex items-center gap-1.5 rounded-control border border-line bg-white px-3 py-1 font-mono text-xs font-medium text-navy"
                    >
                      <CommonwealthStar size={10} tone="red" />
                      <span>{channel}</span>
                    </span>
                  )
                )}
              </div>
            </div>

            <div className="lg:col-span-5 flex lg:justify-end">
              <Button variant="primary" size="md" href="#pricing">
                {LIVE_SPORTS_CONTENT.cta}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
