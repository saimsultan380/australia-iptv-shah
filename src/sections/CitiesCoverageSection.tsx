import React from "react";
import { CITIES_CONTENT } from "@/lib/siteContent";
import { SectionHeader } from "@/components/SectionHeader";
import { CommonwealthStar, StarRule } from "@/components/SouthernCross";

export function CitiesCoverageSection() {
  return (
    <section id="cities-coverage" className="section-pad bg-white">
      <div className="container-au">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-12">
          <div className="lg:col-span-8">
            <SectionHeader label="Australia-Wide Streaming" />
            <h2 data-reveal="heading" className="heading-section text-navy">
              IPTV for <span className="text-red">Australia:</span> Stream
              Across Major Cities &amp; Regional Areas
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="copy-lead text-ink-2">{CITIES_CONTENT.intro}</p>
          </div>
        </div>

        {/* Architectural Typographic Ledger (Zero Tourist Maps) */}
        <div
          data-reveal-group=""
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {CITIES_CONTENT.locations.map((loc) => (
            <div
              key={loc.label}
              data-reveal-item=""
              className="group flex items-center gap-3 rounded-frame border border-line bg-navy-50/70 px-6 py-5 transition-all duration-200 hover:-translate-y-1 hover:border-navy hover:bg-white hover:shadow-card-hover"
            >
              <CommonwealthStar size={12} tone="red" />
              <span className="font-display text-[15.5px] sm:text-[17px] font-semibold text-navy leading-snug">
                {loc.label}
              </span>
            </div>
          ))}
        </div>

        <StarRule className="my-10" />

        <p className="text-[14.5px] sm:text-[15.5px] text-ink-2 max-w-[74ch]">
          {CITIES_CONTENT.note}
        </p>
      </div>
    </section>
  );
}
