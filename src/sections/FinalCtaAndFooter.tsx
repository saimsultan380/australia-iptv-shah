import Image from "next/image";
import Link from "next/link";
import { FINAL_CTA_CONTENT } from "@/lib/siteContent";
import { BrandWordmark } from "@/components/BrandWordmark";
import { SectionHeader } from "@/components/SectionHeader";
import { SouthernCross, StarRule } from "@/components/SouthernCross";
import { Button } from "@/components/Button";
import {
  getWhatsAppUrl,
  LEGAL_LINKS,
  SUPPORT_PHONE,
} from "@/lib/legal";
import { CONTACT_ROUTE, INSTALLATION_ROUTE, RESELLER_ROUTE, SUBSCRIPTION_ROUTE, type SitePage } from "@/lib/seo";
import styles from "./FinalCtaAndFooter.module.css";

export function FinalCtaAndFooter() {
  return (
    <>
      {/* Final CTA Section */}
      <section aria-labelledby="final-cta-heading" className="section-pad-lg border-t border-line bg-white">
        <div className="container-au">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6 space-y-6">
              <div>
                <SectionHeader label="Start Streaming Today" />
                <h2
                  id="final-cta-heading"
                  data-reveal="heading"
                  className="heading-section text-navy"
                >
                  {FINAL_CTA_CONTENT.h2}
                </h2>
              </div>

              <div className="space-y-3.5 copy-lead text-ink-2 max-w-[60ch]">
                {FINAL_CTA_CONTENT.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap gap-2.5">
                <Button
                  variant="primary"
                  size="md"
                  href={SUBSCRIPTION_ROUTE.href}
                  placeholderAction="buy-iptv-from-12"
                >
                  {FINAL_CTA_CONTENT.ctas[0]}
                </Button>
                <Button
                  variant="outline-navy"
                  size="md"
                  href="#free-trial"
                  placeholderAction="claim-free-trial"
                >
                  {FINAL_CTA_CONTENT.ctas[1]}
                </Button>
                <Button
                  variant="outline-navy"
                  size="md"
                  href={CONTACT_ROUTE.href}
                  withArrow={false}
                >
                  {FINAL_CTA_CONTENT.ctas[2]}
                </Button>
              </div>
            </div>

            <div className="mx-auto w-full max-w-[640px] lg:col-span-6">
              <Image
                src="/images/iptv-subscription-devices.webp"
                alt="A desktop monitor, laptop, tablet and smartphone displaying science fiction, motorsport, an aerial landscape and a thriller."
                width={1280}
                height={960}
                sizes="(min-width: 1400px) 640px, (min-width: 1024px) 46vw, (min-width: 720px) 640px, 92vw"
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </>
  );
}

export function SiteFooter({ page = "home" }: { page?: SitePage }) {
  const homePrefix = page === "home" ? "" : "/";
  const trialHref = page === "subscription" ? "#subscription-trial" : page === "contact" ? "#contact-trial" : page === "installation" ? "#guide-trial" : page === "reseller" ? "/#free-trial" : "#free-trial";
  /* Architectural Footer */
  return (
    <footer
      id="footer-contact"
      className={`band-navy bg-navy-deep pb-10 text-white ${styles.footer}`}
    >
      <div className="container-au">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <BrandWordmark onDark />
            <span aria-hidden="true" className="block h-1 w-10 rounded-full bg-red" />
            <p className="text-sm leading-relaxed text-white/90 max-w-[36ch]">
              Internet-based television subscriptions for compatible Smart
              TVs, streaming devices, smartphones, and computers across
              Australia.
            </p>
          </div>

          {/* Subscriptions Links */}
          <div className="lg:col-span-2 space-y-3.5">
            <h3 className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-white border-b-2 border-red pb-1.5">
              Subscriptions
            </h3>
            <ul className="space-y-2.5 text-sm text-white/90">
              <li>
                <a href={`${SUBSCRIPTION_ROUTE.href}#plan-1-month`} className="hover:underline decoration-red underline-offset-4">
                  1 Month (AUD 12)
                </a>
              </li>
              <li>
                <a href={`${SUBSCRIPTION_ROUTE.href}#plan-3-months`} className="hover:underline decoration-red underline-offset-4">
                  3 Months (AUD 15)
                </a>
              </li>
              <li>
                <a href={`${SUBSCRIPTION_ROUTE.href}#plan-6-months`} className="hover:underline decoration-red underline-offset-4">
                  6 Months (AUD 45)
                </a>
              </li>
              <li>
                <a href={`${SUBSCRIPTION_ROUTE.href}#plan-12-months`} className="hover:underline decoration-red underline-offset-4">
                  12 Months (AUD 55)
                </a>
              </li>
              <li>
                <a href={trialHref} className="hover:underline decoration-red underline-offset-4">
                  IPTV Free Trial
                </a>
              </li>
            </ul>
          </div>

          {/* Guide & Content Links */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-white border-b-2 border-red pb-1.5">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-white/90">
              <li>
                <a href={`${homePrefix}#entertainment`} className="hover:underline decoration-red underline-offset-4">
                  Entertainment Categories
                </a>
              </li>
              <li>
                <a href={`${homePrefix}#live-sports`} className="hover:underline decoration-red underline-offset-4">
                  Live Sports IPTV
                </a>
              </li>
              <li>
                <a href={`${homePrefix}#devices`} className="hover:underline decoration-red underline-offset-4">
                  Compatible Devices &amp; Players
                </a>
              </li>
              <li>
                <Link href={INSTALLATION_ROUTE.href} aria-current={page === "installation" ? "page" : undefined} className="hover:underline decoration-red underline-offset-4">
                  IPTV Installation Guide
                </Link>
              </li>
              <li>
                <a href={`${homePrefix}#streaming-quality`} className="hover:underline decoration-red underline-offset-4">
                  HD, Full HD &amp; 4K Speeds
                </a>
              </li>
              <li>
                <Link href={RESELLER_ROUTE.href} aria-current={page === "reseller" ? "page" : undefined} className="hover:underline decoration-red underline-offset-4">
                  IPTV Reseller Programme
                </Link>
              </li>
              <li>
                <a href={`${homePrefix}#faq`} className="hover:underline decoration-red underline-offset-4">
                  Frequently Asked Questions
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-white border-b-2 border-red pb-1.5">
              Support &amp; Legal
            </h3>
              <a
                href={getWhatsAppUrl("Hi, I have an enquiry about Australia IPTV.")}
                target="_blank"
                rel="noopener noreferrer"
                className="block font-mono text-sm font-medium text-white underline decoration-red underline-offset-4 hover:text-white/90"
              >
                WhatsApp: {SUPPORT_PHONE}
              </a>
            <ul className="space-y-2.5 text-sm text-white/90">
              <li>
                <Link href={CONTACT_ROUTE.href} aria-current={page === "contact" ? "page" : undefined} className="decoration-red underline-offset-4 hover:text-white hover:underline">
                  Contact &amp; Support
                </Link>
              </li>
              {LEGAL_LINKS.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="decoration-red underline-offset-4 hover:text-white hover:underline">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <StarRule onDark className="mb-6" />

        {/* Independent Broadcaster & Copyright Notice */}
        <p className="mb-6 text-xs sm:text-[13px] leading-relaxed text-white/82 max-w-[105ch]">
          Australia IPTV operates independently and is not affiliated with or
          endorsed by any television network, broadcaster, or content owner
          referenced on this website. All trademarks, brand names, and
          channel names belong to their respective owners. Access to
          third-party streams is provided subject to applicable laws, and
          viewers are responsible for ensuring lawful use in their
          jurisdiction. For copyright enquiries, please review our{" "}
          <Link
            href="/dmca/"
            className="font-semibold text-white underline decoration-red underline-offset-4 hover:text-white/90"
          >
            DMCA Policy
          </Link>
          .
        </p>

        {/* Bottom Closing Bar with Small Southern Cross Mark */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-white/85">
          <p>
            Copyright &copy; 2026 Australia IPTV. All rights reserved.
            <span className="hidden sm:inline">
              {" "}
              | Australian IPTV Subscriptions · Live TV, Sports, Movies &amp;
              Series
            </span>
          </p>

          <div className="flex items-center gap-3 shrink-0">
            <span className="label-mono text-white/80">
              DESIGNED FOR AUSTRALIAN VIEWERS
            </span>
            <SouthernCross
              tone="white"
              className="h-10 w-8"
              ariaLabel="Southern Cross closing mark"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
