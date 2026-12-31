import type { ReactNode } from "react";
import Image from "next/image";
import { ArrowRight, Check, Plus } from "@phosphor-icons/react/dist/ssr";
import { Button } from "@/components/Button";
import { JsonLd } from "@/components/JsonLd";
import { SectionHeader } from "@/components/SectionHeader";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/sections/FinalCtaAndFooter";
import { getWhatsAppUrl } from "@/lib/legal";
import { canonicalUrl, CONTACT_ROUTE, INSTALLATION_ROUTE, pageMetadata, SUBSCRIPTION_ROUTE } from "@/lib/seo";
import { SUBSCRIPTION_CONTENT as copy } from "@/lib/subscriptionContent";
import styles from "./subscription.module.css";

export const metadata = pageMetadata(SUBSCRIPTION_ROUTE.href, copy.title, copy.description, {
  url: "/images/og-iptv-subscription.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "Australia IPTV streaming subscription",
});

const trialHref = getWhatsAppUrl("Hi, I'd like to request an IPTV free trial.");
const renewalHref = getWhatsAppUrl("Hi, I'd like to renew my IPTV subscription.");
const channelListHref = getWhatsAppUrl("Hi, can you share the current Australia IPTV channel list?");
const annualPlan = copy.plans.items[3];

function orderHref(plan: (typeof copy.plans.items)[number]) {
  return getWhatsAppUrl(
    `Hello, I'd like to order the ${plan.period} IPTV subscription (AUD ${plan.price.slice(1)}). Please let me know the next steps.`,
  );
}

function SectionTitle({ label, heading, intro }: { label: string; heading: string; intro?: string }) {
  return (
    <header className="mb-7 max-w-3xl space-y-3">
      <SectionHeader label={label} />
      <h2 className="heading-section text-navy">{heading}</h2>
      {intro && <p className="copy-lead text-ink-2">{intro}</p>}
    </header>
  );
}

function CheckList({ items }: { items: readonly string[] }) {
  return (
    <ul className="space-y-2.5 text-sm">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5">
          <Check size={17} weight="bold" className="mt-0.5 shrink-0 text-red" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function DetailCards({ items }: { items: readonly { title: string; description: string }[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <article key={item.title} className="rounded-frame border border-line bg-white p-4 sm:p-5">
          <h3 className="font-display text-lg font-bold text-navy">{item.title}</h3>
          <p className="mt-1 text-sm leading-relaxed text-ink-2">{item.description}</p>
        </article>
      ))}
    </div>
  );
}

function DataTable({ columns, rows, label }: { columns: readonly string[]; rows: readonly (readonly string[])[]; label: string }) {
  return (
    <div className="overflow-hidden rounded-frame border border-line bg-white">
      <div role="region" aria-label={label} tabIndex={0} className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <caption className="sr-only">{label}</caption>
          <thead className="bg-navy text-white">
            <tr>
              {columns.map((column) => <th key={column} scope="col" className="px-4 py-3 font-semibold sm:px-5">{column}</th>)}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map(([name, ...values]) => (
              <tr key={name} className="even:bg-navy-50/60">
                <th scope="row" className="px-4 py-3 font-semibold text-navy sm:px-5">{name}</th>
                {values.map((value, i) => <td key={columns[i + 1]} className="px-4 py-3 text-ink-2 sm:px-5">{value}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Illustration({ image, alt, children, id, tone = "white" }: {
  image: string; alt: string; children: ReactNode; id?: string; tone?: "white" | "soft";
}) {
  return (
    <section id={id} className={`section-pad scroll-mt-20 ${tone === "soft" ? "bg-navy-50" : "bg-white"}`}>
      <div className="container-au grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <div>{children}</div>
        <Image
          src={image}
          alt={alt}
          width={1200}
          height={900}
          sizes="(min-width: 1440px) 580px, (min-width: 1024px) 46vw, (min-width: 680px) 580px, 92vw"
          className="mx-auto h-auto w-full max-w-[580px] object-contain"
        />
      </div>
    </section>
  );
}

const entertainmentImages = [
  { src: "/images/australia-iptv-provider-tv.webp", position: "center" },
  { src: "/images/sports-afl.webp", position: "center" },
  { src: "/images/hero-streaming-devices.webp", position: "right center" },
  { src: "/images/subscription-series.webp", position: "center" },
  { src: "/images/subscription-news.webp", position: "center" },
  { src: "/images/subscription-family.webp", position: "center" },
] as const;

export default function SubscriptionPage() {
  return (
    <>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-control focus:bg-red focus:px-4 focus:py-2 focus:text-white">
        Skip to main content
      </a>
      <SiteHeader page="subscription" />
      <main id="main-content" className="pt-16">
        <section className={styles.hero} aria-labelledby="subscription-title">
          <div className={styles.heroArt}>
            <Image src="/images/subscription-hero.webp" fill preload sizes="100vw" alt="" />
          </div>
          <div className="container-au relative">
            <div className={styles.heroCopy}>
              <SectionHeader label="Australia IPTV Subscription" onDark />
              <h1 id="subscription-title" className="heading-section">{copy.hero.heading}</h1>
              {copy.hero.paragraphs.map((paragraph) => <p key={paragraph} className="text-sm leading-relaxed text-white/88 sm:text-base">{paragraph}</p>)}
              <div className="mt-3 flex flex-wrap gap-3">
                <Button href="#plans">{copy.hero.buttons[0]}</Button>
                <Button href="#subscription-trial" variant="outline-white" withArrow={false}>{copy.hero.buttons[1]}</Button>
              </div>
            </div>
            <nav aria-label="Jump to a subscription plan" className={styles.priceStrip}>
              {copy.plans.items.map((plan) => (
                <a href={`#plan-${plan.id}`} key={plan.id} className={plan.id === annualPlan.id ? styles.featuredPrice : undefined}>
                  <span>{plan.period}</span>
                  <strong>AUD {plan.price.slice(1)}</strong>
                  <ArrowRight size={17} aria-hidden="true" />
                </a>
              ))}
            </nav>
          </div>
        </section>

        <section id="plans" className="section-pad scroll-mt-16 bg-white">
          <div className="container-au">
            <SectionTitle label="Subscription Plans" heading={copy.plans.heading} intro={copy.plans.intro} />
            <p className="mb-5 text-sm text-ink-2">Prices are in AUD. Select a plan to confirm your order and payment details with our team on WhatsApp.</p>
            <div className="grid items-stretch gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {copy.plans.items.map((plan) => (
                <article id={`plan-${plan.id}`} key={plan.id} className={`flex scroll-mt-24 flex-col rounded-frame border p-5 sm:p-6 ${"badge" in plan ? "border-navy bg-navy-50" : "border-line bg-white"}`}>
                  <div className="flex min-h-6 items-center">
                    {"badge" in plan && <span className="rounded-control bg-red px-2 py-1 text-xs font-bold text-white">{plan.badge}</span>}
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold text-navy">{plan.heading}</h3>
                  <p className="mb-2 mt-3 text-navy"><strong className="font-display text-4xl">{plan.price}</strong><span className="text-sm"> / {plan.period}</span></p>
                  <p className="mb-4 text-sm text-ink-2">{plan.description}</p>
                  <CheckList items={plan.features} />
                  <div className="mt-auto pt-5"><Button className="w-full" href={orderHref(plan)} variant={"badge" in plan ? "primary" : "outline-navy"}>{plan.cta}</Button></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="compare" className="section-pad scroll-mt-16 bg-navy-50">
          <div className="container-au grid items-center gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-12">
            <div>
              <SectionTitle label="Price Comparison" heading={copy.compare.heading} intro={copy.compare.intro} />
              <DataTable columns={copy.compare.columns} rows={copy.compare.rows} label="Compare subscription prices in AUD" />
              <p className="mt-3 text-sm text-ink-2">{copy.compare.note}</p>
            </div>
            <aside className="band-navy rounded-frame bg-navy p-6 text-white sm:p-9">
              <div className="font-display text-6xl font-bold">{annualPlan.price}<span className="ml-2 text-lg">/ 12 months</span></div>
              <h3 className="mt-5 font-display text-2xl font-bold">{copy.annual.heading}</h3>
              <p className="mb-5 mt-2 text-base text-white/85">{copy.annual.intro}</p>
              <Button href={orderHref(annualPlan)}>{copy.annual.cta}</Button>
            </aside>
          </div>
        </section>

        <section id="included" className="section-pad scroll-mt-16 bg-white">
          <div className="container-au">
            <SectionTitle label="What's Included" heading={copy.entertainment.heading} intro={copy.entertainment.intro} />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {copy.entertainment.items.map((item, i) => {
                const art = entertainmentImages[i];
                return (
                  <article key={item.title} className="overflow-hidden rounded-frame border border-line">
                    <div className="relative aspect-[16/8] bg-navy-50">
                      <Image src={art.src} alt="" fill sizes="(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 92vw" className="object-cover" style={{ objectPosition: art.position }} />
                    </div>
                    <div className="p-5">
                      <h3 className="font-display text-xl font-bold text-navy">{item.title}</h3>
                      <p className="mt-2 text-sm text-ink-2">{item.description}</p>
                    </div>
                  </article>
                );
              })}
            </div>
            <p className="my-5 text-sm text-ink-2">{copy.entertainment.note}</p>
            <Button href={channelListHref} variant="outline-navy">{copy.entertainment.cta}</Button>
          </div>
        </section>

        <section className="section-pad bg-navy-50">
          <div className="container-au">
            <SectionTitle label="Why Australia IPTV" heading={copy.benefits.heading} intro={copy.benefits.intro} />
            <DetailCards items={copy.benefits.items} />
            <div className="mt-6"><Button href="#plans">{copy.benefits.cta}</Button></div>
          </div>
        </section>

        <section id="supported-devices" className="section-pad scroll-mt-16 bg-white">
          <div className="container-au grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
            <div className="lg:sticky lg:top-24">
              <SectionTitle label="Compatible Devices" heading={copy.devices.heading} intro={copy.devices.intro} />
              <Image src="/images/iptv-compatible-devices.webp" alt="Monitor, laptop, tablet and phone with streaming content on their screens." width={1200} height={800} sizes="(min-width: 1024px) 42vw, 92vw" className="mb-6 h-auto w-full max-w-[520px]" />
              <Button href={INSTALLATION_ROUTE.href} variant="outline-navy">{copy.devices.cta}</Button>
            </div>
            <div>
              <DataTable columns={copy.devices.columns} rows={copy.devices.rows} label="Devices and recommended IPTV players" />
              <p className="mt-3 text-sm text-ink-2">{copy.devices.note}</p>
            </div>
          </div>
        </section>

        <Illustration id="subscription-setup" tone="soft" image="/images/iptv-setup-guide.webp" alt="Streaming setup confirmation shown on a phone beside a television.">
          <SectionTitle label="Quick 4-Step Setup" heading={copy.setup.heading} intro={copy.setup.intro} />
          <DetailCards items={copy.setup.items} />
          <div className="mt-6"><Button href="#plans">{copy.setup.cta}</Button></div>
        </Illustration>

        <section className="section-pad bg-white">
          <div className="container-au grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <SectionTitle label="Activation Requirements" heading={copy.activation.heading} intro={copy.activation.intro} />
              <CheckList items={copy.activation.items} />
            </div>
            <div>
              <h3 className="mb-3 font-display text-2xl font-bold text-navy">{copy.activation.speedTitle}</h3>
              <DataTable columns={copy.activation.columns} rows={copy.activation.rows} label={copy.activation.speedTitle} />
              <p className="mt-3 text-sm text-ink-2">{copy.activation.note}</p>
            </div>
          </div>
        </section>

        <section className="section-pad bg-navy-50">
          <div className="container-au">
            <SectionTitle label="Buying Guide" heading={copy.choosing.heading} intro={copy.choosing.intro} />
            <DetailCards items={copy.choosing.items} />
          </div>
        </section>

        <Illustration id="subscription-trial" image="/images/iptv-free-trial.webp" alt="Australian football on a TV with a smartphone and a trial checkmark.">
          <SectionTitle label="IPTV Free Trial" heading={copy.trial.heading} intro={copy.trial.intro} />
          <p className="mb-3 font-semibold text-navy">{copy.trial.listTitle}</p>
          <CheckList items={copy.trial.items} />
          <div className="mt-6"><Button href={trialHref}>{copy.trial.cta}</Button></div>
        </Illustration>

        <Illustration id="subscription-renewal" tone="soft" image="/images/subscription-renewal.webp" alt="Blue mountain scenery on a television with a renewal symbol on a nearby smartphone.">
          <SectionTitle label="Subscription Renewal" heading={copy.renewal.heading} />
          <div className="space-y-3 text-ink-2">{copy.renewal.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href={renewalHref}>{copy.renewal.buttons[0]}</Button>
            <Button href={CONTACT_ROUTE.href} variant="outline-navy">{copy.renewal.buttons[1]}</Button>
          </div>
        </Illustration>

        <section id="subscription-faq" className="section-pad scroll-mt-16 bg-white">
          <div className="container-au">
            <div className="mx-auto max-w-4xl">
              <SectionTitle label="Subscription Help" heading={copy.faq.heading} />
              <div className="overflow-hidden rounded-frame border border-line">
                {copy.faq.items.map(({ question, answer }) => (
                  <details key={question} className="group border-b border-line px-5 last:border-b-0 open:bg-navy-50/60">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-base font-semibold text-navy [&::-webkit-details-marker]:hidden">
                      {question}<Plus size={18} aria-hidden="true" className="shrink-0 transition-transform group-open:rotate-45" />
                    </summary>
                    <p className="pb-5 text-sm leading-relaxed text-ink-2">{answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section-pad bg-white">
          <div className="container-au">
            <div className="band-navy rounded-frame bg-navy p-6 text-white sm:p-12">
              <h2 className="heading-section max-w-3xl">{copy.close.heading}</h2>
              <div className="my-5 max-w-2xl space-y-2 text-white/85">{copy.close.paragraphs.map(p => <p key={p}>{p}</p>)}</div>
              <div className="flex flex-wrap gap-3">
                <Button href="#plans">{copy.close.buttons[0]}</Button>
                <Button href={orderHref(annualPlan)} variant="outline-white">{copy.close.buttons[1]}</Button>
                <Button href="#subscription-trial" variant="outline-white">{copy.close.buttons[2]}</Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter page="subscription" />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: canonicalUrl("/") },
          { "@type": "ListItem", position: 2, name: "IPTV Subscription", item: canonicalUrl(SUBSCRIPTION_ROUTE.href) },
        ],
      }} />
    </>
  );
}
