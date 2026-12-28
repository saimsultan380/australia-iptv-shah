import React from "react";
import { cn } from "@/lib/cn";
import { WHY_CHOOSE_CONTENT } from "@/lib/siteContent";
import { SectionHeader } from "@/components/SectionHeader";
import { CommonwealthStar } from "@/components/SouthernCross";
import { Button } from "@/components/Button";

const BENEFIT_SPANS: ReadonlyArray<{
  span: string;
  navy?: boolean;
}> = [
  { span: "md:col-span-6 lg:col-span-5", navy: true },
  { span: "md:col-span-6 lg:col-span-4" },
  { span: "md:col-span-6 lg:col-span-3" },
  { span: "md:col-span-6 lg:col-span-3" },
  { span: "md:col-span-6 lg:col-span-5" },
  { span: "md:col-span-6 lg:col-span-4", navy: true },
  { span: "md:col-span-6 lg:col-span-6" },
  { span: "md:col-span-6 lg:col-span-6" },
];

export function WhyChooseSection() {
  return (
    <section id="why-choose" className="section-pad bg-navy-50">
      <div className="container-au">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-12">
          <div className="lg:col-span-8">
            <SectionHeader label="Why Choose Us" />
            <h2 data-reveal="heading" className="heading-section text-navy">
              Why <span className="text-red">Choose</span> IPTV Australia TV as
              Your Australian IPTV Service Provider?
            </h2>
          </div>
          <div className="lg:col-span-4 space-y-4">
            <p className="copy-lead text-ink-2">{WHY_CHOOSE_CONTENT.intro}</p>
            <Button variant="primary" size="md" href="#pricing">
              {WHY_CHOOSE_CONTENT.cta}
            </Button>
          </div>
        </div>

        {/* Asymmetric 8-Tile Bento Grid */}
        <div
          data-reveal-group=""
          className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5"
        >
          {WHY_CHOOSE_CONTENT.benefits.map((benefit, index) => {
            const layout = BENEFIT_SPANS[index];
            const isNavy = Boolean(layout.navy);

            return (
              <article
                key={benefit.title}
                data-reveal-item=""
                className={cn(
                  "rounded-frame p-6 sm:p-7 flex flex-col justify-between gap-6 border transition-all duration-200 hover:-translate-y-1.5 hover:shadow-card-hover",
                  layout.span,
                  isNavy
                    ? "bg-navy text-white border-navy"
                    : "bg-white text-ink border-line"
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={cn(
                      "font-display text-lg sm:text-xl font-bold tracking-tight",
                      isNavy ? "text-white" : "text-red"
                    )}
                  >
                    {benefit.tag}
                  </span>
                  <CommonwealthStar
                    size={12}
                    tone={isNavy ? "white" : "navy"}
                  />
                </div>

                <div>
                  <h3
                    className={cn(
                      "heading-card",
                      isNavy ? "text-white" : "text-navy"
                    )}
                  >
                    {benefit.title}
                  </h3>
                  <p
                    className={cn(
                      "mt-2 text-[14.5px] sm:text-[15px] leading-relaxed",
                      isNavy ? "text-white/82" : "text-ink-2"
                    )}
                  >
                    {benefit.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
