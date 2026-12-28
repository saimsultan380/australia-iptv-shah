import React from "react";
import {
  Broadcast,
  FilmSlate,
  GlobeHemisphereEast,
  HouseLine,
  MusicNotes,
  Newspaper,
  Smiley,
  Television,
  VideoCamera,
} from "@phosphor-icons/react/dist/ssr";
import { cn } from "@/lib/cn";
import { ENTERTAINMENT_CONTENT } from "@/lib/siteContent";
import { SectionHeader } from "@/components/SectionHeader";
import { Button } from "@/components/Button";

const BENTO_LAYOUT: ReadonlyArray<{
  span: string;
  tone: "navy" | "white" | "red-50";
  Icon: React.ComponentType<{ size?: number; weight?: "regular"; className?: string }>;
}> = [
  { span: "md:col-span-6 lg:col-span-5", tone: "navy", Icon: Television },
  { span: "md:col-span-6 lg:col-span-4", tone: "white", Icon: FilmSlate },
  { span: "md:col-span-6 lg:col-span-3", tone: "red-50", Icon: VideoCamera },
  { span: "md:col-span-6 lg:col-span-4", tone: "white", Icon: Newspaper },
  { span: "md:col-span-6 lg:col-span-5", tone: "white", Icon: Smiley },
  { span: "md:col-span-6 lg:col-span-3", tone: "navy", Icon: Broadcast },
  { span: "md:col-span-4 lg:col-span-3", tone: "white", Icon: GlobeHemisphereEast },
  { span: "md:col-span-4 lg:col-span-5", tone: "white", Icon: HouseLine },
  { span: "md:col-span-4 lg:col-span-4", tone: "white", Icon: MusicNotes },
];

export function EntertainmentSection() {
  return (
    <section id="entertainment" className="section-pad bg-navy-50">
      <div className="container-au">
        {/* Editorial Split Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-12">
          <div className="lg:col-span-8">
            <SectionHeader label="Entertainment & Channels" />
            <h2 data-reveal="heading" className="heading-section text-navy">
              Australian IPTV{" "}
              <span className="text-red">Entertainment:</span> Everything You
              Love to Watch in One Place
            </h2>
          </div>
          <div className="lg:col-span-4 space-y-4">
            <p className="copy-lead text-ink-2">{ENTERTAINMENT_CONTENT.intro}</p>
            <Button variant="primary" size="md" href="#pricing">
              {ENTERTAINMENT_CONTENT.cta}
            </Button>
          </div>
        </div>

        {/* Varied 9-Category Bento Grid */}
        <div
          data-reveal-group=""
          className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5"
        >
          {ENTERTAINMENT_CONTENT.categories.map((cat, idx) => {
            const spec = BENTO_LAYOUT[idx];
            const Icon = spec.Icon;
            const isNavy = spec.tone === "navy";
            const isRedSoft = spec.tone === "red-50";

            return (
              <article
                key={cat.title}
                data-reveal-item=""
                className={cn(
                  "rounded-frame p-6 sm:p-7 flex flex-col justify-between gap-6 border transition-all duration-200 hover:-translate-y-1.5 hover:shadow-card-hover",
                  spec.span,
                  isNavy && "bg-navy text-white border-navy",
                  isRedSoft && "bg-red-50 text-ink border-red/20",
                  spec.tone === "white" && "bg-white text-ink border-line"
                )}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      "label-mono",
                      isNavy ? "text-white/70" : isRedSoft ? "text-red" : "text-ink-2"
                    )}
                  >
                    CATEGORY 0{idx + 1}
                  </span>
                  <Icon
                    size={26}
                    weight="regular"
                    className={isNavy ? "text-white" : isRedSoft ? "text-red" : "text-navy"}
                  />
                </div>

                <div>
                  <h3
                    className={cn(
                      "heading-card",
                      isNavy ? "text-white" : "text-navy"
                    )}
                  >
                    {cat.title}
                  </h3>
                  <p
                    className={cn(
                      "mt-2 text-[14.5px] sm:text-[15px] leading-relaxed",
                      isNavy ? "text-white/82" : "text-ink-2"
                    )}
                  >
                    {cat.description}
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
