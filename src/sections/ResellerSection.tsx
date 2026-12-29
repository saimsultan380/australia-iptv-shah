import Image from "next/image";
import { Check } from "@phosphor-icons/react/dist/ssr";
import { RESELLER_CONTENT } from "@/lib/siteContent";
import { getWhatsAppUrl } from "@/lib/legal";
import { SectionHeader } from "@/components/SectionHeader";
import { Button } from "@/components/Button";

export function ResellerSection() {
  return (
    <section id="reseller" className="section-pad bg-navy-50">
      <div className="container-au">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="mx-auto w-full max-w-xl lg:order-last lg:col-span-6">
            <Image
              src="/images/iptv-reseller.webp"
              alt="Illustrative streaming reseller dashboard on a laptop with a red growth arrow."
              width={1280}
              height={960}
              sizes="(min-width: 1280px) 576px, (min-width: 1024px) 45vw, (min-width: 640px) 576px, 90vw"
              className="h-auto w-full"
            />
          </div>
          {/* Left Column: Heading, Intro, 4 Big-Check Checklist Items & CTAs */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <SectionHeader label="Reseller Programme" />
              <h2 data-reveal="heading" className="heading-section text-navy">
                Become an IPTV <span className="text-red">Reseller</span> in
                Australia &amp; Grow Your Streaming Business
              </h2>
            </div>

            <p className="copy-lead text-ink-2">{RESELLER_CONTENT.intro}</p>

            <ul data-reveal-group="" className="space-y-3 pt-1">
              {RESELLER_CONTENT.features.map((feat) => (
                <li
                  key={feat.title}
                  data-reveal-item=""
                  className="flex items-start gap-3.5 rounded-frame border border-line bg-white p-4 sm:p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-card-hover"
                >
                  <span
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-control bg-navy text-white mt-0.5"
                    aria-hidden="true"
                  >
                    <Check size={15} weight="regular" />
                  </span>
                  <div>
                    <h3 className="font-display text-[16px] sm:text-[17.5px] font-semibold text-navy leading-snug">
                      {feat.title}
                    </h3>
                    <p className="mt-1 text-[14.5px] leading-relaxed text-ink-2">
                      {feat.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="pt-1 flex flex-wrap gap-2.5">
              <Button
                variant="primary"
                size="md"
                href={getWhatsAppUrl(
                  "Hi, I would like to become an Australia IPTV reseller."
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                {RESELLER_CONTENT.primaryCta}
              </Button>
              <Button
                variant="outline-navy"
                size="md"
                href={getWhatsAppUrl(
                  "Hi, I would like to enquire about Australia IPTV reseller plans."
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                {RESELLER_CONTENT.secondaryCta}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
