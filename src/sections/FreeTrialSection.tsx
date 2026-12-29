import Image from "next/image";
import { FREE_TRIAL_CONTENT } from "@/lib/siteContent";
import { getWhatsAppUrl } from "@/lib/legal";
import { SectionHeader } from "@/components/SectionHeader";
import { CommonwealthStar } from "@/components/SouthernCross";
import { Button } from "@/components/Button";

export function FreeTrialSection() {
  return (
    <section id="free-trial" className="section-pad bg-white pt-4">
      <div className="container-au">
        {/* Dedicated --red-50 Highlight Block */}
        <div className="rounded-frame border border-red/20 bg-red-50 p-5 sm:p-8 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="mx-auto w-full max-w-xl lg:order-last lg:col-span-6">
              <Image
                src="/images/iptv-free-trial.webp"
                alt="A TV showing Australian rules football beside a smartphone displaying Sydney Harbour and a remote control."
                width={1280}
                height={960}
                sizes="(min-width: 1440px) 576px, (min-width: 1024px) 42vw, (min-width: 700px) 576px, 90vw"
                className="h-auto w-full"
              />
            </div>
            {/* Left Column: Copy, 5-Star Evaluation Checklist & CTAs */}
            <div className="lg:col-span-6 space-y-5">
              <div>
                <SectionHeader label="IPTV Free Trial" />
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-sm sm:text-base font-bold uppercase tracking-wider text-navy">
                    AUD
                  </span>
                  <span
                    data-reveal="numeral"
                    className="numeral-display text-red"
                    style={{ fontSize: "var(--text-numeral-xl)" }}
                  >
                    0
                  </span>
                  <span className="ml-1.5 label-mono text-navy">
                    EVALUATE BEFORE
                    <br />
                    PURCHASING
                  </span>
                </div>
              </div>

              <h2 data-reveal="heading" className="heading-section text-navy">
                IPTV Australia <span className="text-red">Free</span> Trial to
                Test Our IPTV Service Before You Buy
              </h2>

              <p className="copy-lead text-ink-2">{FREE_TRIAL_CONTENT.intro}</p>

              <ul className="space-y-2 pt-0.5">
                {FREE_TRIAL_CONTENT.checklist.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 rounded-control bg-white/90 border border-red/15 px-3.5 py-2 font-display text-[14.5px] sm:text-[15.5px] font-semibold text-navy"
                  >
                    <CommonwealthStar size={12} tone="red" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="text-[14.5px] sm:text-[15.5px] text-ink-2">
                {FREE_TRIAL_CONTENT.closing}
              </p>

              <div className="pt-1 flex flex-wrap gap-2.5">
                <Button
                  variant="primary"
                  size="md"
                  href={getWhatsAppUrl(
                    "Hi, I would like to request an Australia IPTV free trial."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {FREE_TRIAL_CONTENT.primaryCta}
                </Button>
                <Button
                  variant="outline-navy"
                  size="md"
                  href={getWhatsAppUrl(
                    "Hi, I have a question about Australia IPTV."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {FREE_TRIAL_CONTENT.secondaryCta}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
