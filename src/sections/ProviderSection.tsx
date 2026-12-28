import Image from "next/image";
import { PROVIDER_CONTENT } from "@/lib/siteContent";
import { SectionHeader } from "@/components/SectionHeader";
import { CommonwealthStar, StarRule } from "@/components/SouthernCross";
import { Button } from "@/components/Button";
import styles from "./ProviderSection.module.css";

export function ProviderSection() {
  return (
    <section id="provider" className="section-pad bg-white">
      <div className="container-au">
        <div className="grid grid-cols-1 gap-y-7 lg:grid-cols-12 lg:gap-x-10">
          <div className="space-y-6 lg:col-span-5 lg:col-start-1 lg:row-start-1">
            <div>
              <SectionHeader label="Australian IPTV Provider" />
              <h2
                data-reveal="heading"
                className="heading-section text-navy"
              >
                Buy IPTV Australia from the{" "}
                <span className="text-red">Best</span> IPTV Providers in Australia
              </h2>
            </div>

            <div className="space-y-3.5 copy-lead text-ink-2">
              {PROVIDER_CONTENT.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1">
            <div className={styles.visual}>
              <Image
                src="/images/australia-iptv-provider-tv.webp"
                alt="A slim television displaying a blue river winding through red sandstone cliffs, with a remote beside it."
                width={1400}
                height={1050}
                sizes="(min-width: 1400px) 660px, (min-width: 1024px) 48vw, 94vw"
                className={styles.image}
              />
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5 lg:col-start-1 lg:row-start-2">
            <StarRule className="pt-1" />

            <div
              data-reveal-group=""
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5 pt-1"
            >
              {PROVIDER_CONTENT.features.map((feat) => (
                <div
                  key={feat.title}
                  data-reveal-item=""
                  className="rounded-frame border border-line bg-navy-50/70 p-4 transition-all duration-200 hover:-translate-y-1 hover:bg-navy-50 hover:shadow-card-hover"
                >
                  <div className="flex items-start gap-2.5">
                    <CommonwealthStar
                      size={13}
                      tone="red"
                      className="mt-1.5"
                    />
                    <div>
                      <h3 className="font-display text-[16px] sm:text-[17px] font-semibold text-navy leading-snug">
                        {feat.title}
                      </h3>
                      <p className="mt-1 text-[14.5px] leading-relaxed text-ink-2">
                        {feat.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-1">
              <Button variant="primary" size="md" href="#pricing">
                {PROVIDER_CONTENT.cta}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
