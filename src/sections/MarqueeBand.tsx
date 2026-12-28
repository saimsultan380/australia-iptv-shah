import type { ComponentProps } from "react";
import { MARQUEE_ITEMS } from "@/lib/siteContent";
import { StreamingIcon } from "@/components/StreamingIcon";

const marqueeIcons = {
  "Live Australian TV": "live",
  "Australian Rules Football": "football",
  "Rugby League & Rugby Union": "rugby",
  "Live Cricket": "cricket",
  "Movies & On-Demand Entertainment": "movie",
  "TV Shows & Series": "series",
  "Amazon Firestick": "stick",
  "Samsung & LG Smart TV": "tv",
  "Apple TV & iPhone": "devices",
  "HD, Full HD & 4K": "quality",
  "Electronic Programme Guide (EPG)": "guide",
  "NBN & Broadband Compatibility": "broadband",
} satisfies Record<(typeof MARQUEE_ITEMS)[number], ComponentProps<typeof StreamingIcon>["name"]>;

export function MarqueeBand() {
  return (
    <div
      aria-label="Supported entertainment categories and streaming devices"
      className="group relative overflow-hidden border-b border-line bg-white py-4"
    >
      <style>{`
        @keyframes au-marquee-scroll {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        .au-marquee-track {
          display: flex;
          width: max-content;
          animation: au-marquee-scroll 38s linear infinite;
        }
        .group:hover .au-marquee-track {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .au-marquee-track {
            animation: none !important;
            width: 100%;
          }
          .au-marquee-items {
            flex-wrap: wrap;
            justify-content: center;
            row-gap: 0.75rem;
          }
          .au-marquee-clone {
            display: none !important;
          }
        }
      `}</style>

      <div className="au-marquee-track items-center">
        {[0, 1].map((loopIndex) => (
          <ul
            key={loopIndex}
            aria-hidden={loopIndex === 1 ? "true" : undefined}
            className={
              loopIndex === 1
                ? "au-marquee-clone au-marquee-items flex items-center"
                : "au-marquee-items flex items-center"
            }
          >
            {MARQUEE_ITEMS.map((item) => (
              <li
                key={item}
                className="inline-flex items-center gap-2.5 px-4 text-sm font-semibold text-navy"
              >
                <span className="inline-grid size-9 shrink-0 place-items-center rounded-lg bg-red-50 text-red">
                  <StreamingIcon name={marqueeIcons[item]} size={20} />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
