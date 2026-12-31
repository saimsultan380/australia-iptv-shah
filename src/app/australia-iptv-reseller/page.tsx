import Image from "next/image";
import {
  ArrowRight, Briefcase, Check, Coins, Desktop, Plus, ShieldCheck, Stack,
} from "@phosphor-icons/react/dist/ssr";
import { Button } from "@/components/Button";
import { JsonLd } from "@/components/JsonLd";
import { SectionHeader } from "@/components/SectionHeader";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/sections/FinalCtaAndFooter";
import { getWhatsAppUrl } from "@/lib/legal";
import { RESELLER_PAGE_CONTENT as copy } from "@/lib/resellerContent";
import { canonicalUrl, CONTACT_ROUTE, INSTALLATION_ROUTE, pageMetadata, RESELLER_ROUTE, SUBSCRIPTION_ROUTE } from "@/lib/seo";
import styles from "./reseller.module.css";

export const metadata = pageMetadata(RESELLER_ROUTE.href, copy.title, copy.description, {
  url: "/images/og-iptv-reseller.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "Australia IPTV reseller dashboard illustration",
});

const external = { target: "_blank", rel: "noopener noreferrer" } as const;
const enquireHref = getWhatsAppUrl("Hi, I'd like to learn about the Australia IPTV reseller programme.");
const creditsHref = getWhatsAppUrl("Hi, can you share the current IPTV reseller credit prices and minimum purchase requirements?");
const panelHref = getWhatsAppUrl("Hi, how do I apply for access to the Australia IPTV reseller panel?");
const supportHref = getWhatsAppUrl("Hi, I need help with the Australia IPTV reseller programme.");
const icons = [Coins, Briefcase, Stack] as const;

type Item = { title: string; description: string };

function Title({ label, heading, intro }: { label: string; heading: string; intro?: string }) {
  return (
    <header className="mb-6 max-w-3xl space-y-3">
      <SectionHeader label={label} />
      <h2 className="heading-section text-navy">{heading}</h2>
      {intro && <p className="copy-lead text-ink-2">{intro}</p>}
    </header>
  );
}

function Checklist({ items }: { items: readonly string[] }) {
  return (
    <ul className="space-y-2.5 text-sm text-ink-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5">
          <Check size={17} weight="bold" className="mt-0.5 shrink-0 text-red" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Cards({ items }: { items: readonly Item[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {items.map(({ title, description }) => (
        <article key={title} className="rounded-frame border border-line bg-white p-5">
          <h3 className="font-display text-xl font-bold text-navy">{title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-2">{description}</p>
        </article>
      ))}
    </div>
  );
}

function Steps({ items }: { items: readonly Item[] }) {
  return (
    <ol className="space-y-4">
      {items.map(({ title, description }, index) => (
        <li key={title} className="flex items-start gap-3 rounded-control border border-line bg-white p-4">
          <span className="grid size-9 shrink-0 place-items-center rounded-control bg-red-50 font-mono text-xs font-bold text-red" aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div>
            <h3 className="font-display text-lg font-bold text-navy">{title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-ink-2">{description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function Table({ label, columns, rows }: {
  label: string;
  columns: readonly string[];
  rows: readonly (readonly string[])[];
}) {
  return (
    <div role="region" aria-label={label} tabIndex={0} className="overflow-x-auto rounded-frame border border-line bg-white">
      <table className="w-full border-collapse text-left text-sm">
        <caption className="sr-only">{label}</caption>
        <thead className="bg-navy text-white">
          <tr>{columns.map(column => <th key={column} scope="col" className="px-4 py-3 font-semibold sm:px-5">{column}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map(([name, ...values]) => (
            <tr key={name} className="even:bg-navy-50/60">
              <th scope="row" className="px-4 py-3 font-semibold text-navy sm:px-5">{name}</th>
              {values.map((value, index) => <td key={columns[index + 1]} className="px-4 py-3 text-ink-2 sm:px-5">{value}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ResellerPage() {
  return (
    <>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-control focus:bg-red focus:px-4 focus:py-2 focus:text-white">
        Skip to main content
      </a>
      <SiteHeader page="reseller" />
      <main id="main-content" className="flex-1 pt-16">
        <section className={styles.hero} aria-labelledby="reseller-heading">
          <div className={styles.heroArt}>
            <Image src="/images/reseller-page-hero.webp" fill preload sizes="100vw" alt="" />
          </div>
          <div className="container-au relative">
            <div className={styles.heroCopy}>
              <SectionHeader label="Australia IPTV Reseller Programme" onDark />
              <h1 id="reseller-heading" className="heading-section">{copy.hero.heading}</h1>
              {copy.hero.paragraphs.map(paragraph => <p key={paragraph} className="max-w-[62ch] text-sm leading-relaxed text-white/90 sm:text-base">{paragraph}</p>)}
              <div className="mt-2 flex flex-wrap gap-3">
                <Button href="#reseller-onboarding">{copy.hero.buttons[0]}</Button>
                <Button href={panelHref} {...external} variant="outline-white">{copy.hero.buttons[1]}</Button>
              </div>
            </div>
          </div>
        </section>

        <nav aria-label="Reseller programme sections" className="border-b border-line bg-navy-50">
          <div className="container-au flex flex-wrap items-center gap-x-6 gap-y-3 py-4 text-sm font-semibold text-navy">
            <a href="#reseller-panel" className="decoration-red underline-offset-4 hover:underline">Panel Features</a>
            <a href="#reseller-packages" className="decoration-red underline-offset-4 hover:underline">Reseller Packages</a>
            <a href="#reseller-credits" className="decoration-red underline-offset-4 hover:underline">How Credits Work</a>
            <a href="#reseller-onboarding" className="decoration-red underline-offset-4 hover:underline">How to Start</a>
            <a href="#reseller-faq" className="decoration-red underline-offset-4 hover:underline">FAQs</a>
          </div>
        </nav>

        <section className="section-pad bg-white">
          <div className="container-au grid items-center gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
            <div>
              <Title label="Reseller Programme" heading={copy.business.heading} intro={copy.business.intro} />
              <Button href={enquireHref} {...external}>{copy.business.cta}</Button>
            </div>
            <Cards items={copy.business.items} />
          </div>
        </section>

        <section id="reseller-panel" className="section-pad scroll-mt-16 bg-navy-50">
          <div className="container-au grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <Title label="Panel Features" heading={copy.panel.heading} intro={copy.panel.intro} />
              <Cards items={copy.panel.items} />
              <div className="mt-5"><Button href={panelHref} {...external}>{copy.panel.cta}</Button></div>
            </div>
            <figure className="mx-auto w-full max-w-[570px]">
              <Image
                src="/images/iptv-reseller.webp"
                alt="Concept illustration of a subscription management dashboard on a laptop."
                width={1280}
                height={960}
                sizes="(min-width: 1280px) 570px, (min-width: 1024px) 46vw, 90vw"
                className="h-auto w-full"
              />
              <figcaption className="mt-2 text-center text-xs text-ink-2">Illustrative dashboard. Ask us which tools are included in your package.</figcaption>
            </figure>
          </div>
        </section>

        <section id="reseller-packages" className="section-pad scroll-mt-16 bg-white">
          <div className="container-au">
            <Title label="Wholesale Packages" heading={copy.packages.heading} intro={copy.packages.intro} />
            <div className="grid gap-4 lg:grid-cols-3">
              {copy.packages.items.map((plan, index) => {
                const Icon = icons[index];
                const featured = plan.id === "business";
                return (
                  <article id={`reseller-${plan.id}`} key={plan.id} className={`flex scroll-mt-24 flex-col rounded-frame border p-5 sm:p-7 ${featured ? "border-navy bg-navy-50" : "border-line bg-white"}`}>
                    <span className="mb-4 inline-flex size-11 items-center justify-center rounded-control bg-red-50 text-red">
                      <Icon size={24} weight="duotone" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-xl font-bold text-navy">{plan.heading}</h3>
                    <p className="mb-4 mt-2 text-sm leading-relaxed text-ink-2">{plan.description}</p>
                    <Checklist items={plan.features} />
                    <div className="mt-auto pt-5">
                      <Button
                        href={getWhatsAppUrl(`Hi, I'd like a quote, credit details and minimum purchase information for the ${plan.heading}.`)}
                        {...external}
                        variant={featured ? "primary" : "outline-navy"}
                        className="w-full"
                      >
                        {plan.cta}
                      </Button>
                    </div>
                  </article>
                );
              })}
            </div>
            <p className="mt-4 text-sm text-ink-2">{copy.packages.note}</p>
          </div>
        </section>

        <section id="reseller-credits" className="section-pad scroll-mt-16 bg-navy-50">
          <div className="container-au grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <Title label="Reseller Credits" heading={copy.credits.heading} intro={copy.credits.intro} />
              <p className="mb-4 text-sm text-ink-2">{copy.credits.extra}</p>
              <Steps items={copy.credits.steps} />
            </div>
            <div>
              <Image
                src="/images/reseller-page-credits.webp"
                alt="A tablet showing an illustrative credit ledger beside streaming credit tiles."
                width={1200}
                height={900}
                sizes="(min-width: 1024px) 42vw, 90vw"
                className="mx-auto mb-6 h-auto w-full max-w-[470px]"
              />
              <h3 className="mb-3 font-display text-xl font-bold text-navy">{copy.credits.durationTitle}</h3>
              <Table label={copy.credits.durationTitle} columns={copy.credits.columns} rows={copy.credits.rows} />
              <p className="my-4 text-sm text-ink-2">{copy.credits.note}</p>
              <Button href={creditsHref} {...external} variant="outline-navy">{copy.credits.cta}</Button>
            </div>
          </div>
        </section>

        <section className="section-pad bg-white">
          <div className="container-au grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
            <div>
              <Title label="Why Become a Reseller" heading={copy.benefits.heading} intro={copy.benefits.intro} />
              <Button href="#reseller-onboarding">{copy.benefits.cta}</Button>
            </div>
            <Cards items={copy.benefits.items} />
          </div>
        </section>

        <section id="reseller-onboarding" className="section-pad scroll-mt-16 bg-navy-50">
          <div className="container-au grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
            <div>
              <Title label="Getting Started" heading={copy.onboarding.heading} intro={copy.onboarding.intro} />
              <Button href={enquireHref} {...external}>{copy.onboarding.cta}</Button>
            </div>
            <Steps items={copy.onboarding.items} />
          </div>
        </section>

        <section className="section-pad bg-white">
          <div className="container-au">
            <Title label="Who Can Apply" heading={copy.audience.heading} intro={copy.audience.intro} />
            <Cards items={copy.audience.items} />
            <div className="mt-5"><Button href={enquireHref} {...external} variant="outline-navy">{copy.audience.cta}</Button></div>
          </div>
        </section>

        <section id="reseller-devices" className="section-pad scroll-mt-16 bg-navy-50">
          <div className="container-au grid items-start gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
            <div className="lg:sticky lg:top-24">
              <Title label="Customer Devices" heading={copy.devices.heading} intro={copy.devices.intro} />
              <Image src="/images/iptv-compatible-devices.webp" alt="A desktop monitor, laptop, tablet and phone displaying streaming content." width={1200} height={800} sizes="(min-width: 1024px) 40vw, 90vw" className="mb-5 h-auto w-full max-w-[510px]" />
              <Button href={INSTALLATION_ROUTE.href} variant="outline-navy">{copy.devices.cta}</Button>
            </div>
            <div>
              <Table label="Compatible devices and IPTV players" columns={copy.devices.columns} rows={copy.devices.rows} />
              <p className="mt-3 text-sm text-ink-2">{copy.devices.note}</p>
            </div>
          </div>
        </section>

        <section className="section-pad bg-white">
          <div className="container-au">
            <Title label="Account Comparison" heading={copy.compare.heading} intro={copy.compare.intro} />
            <Table label={copy.compare.heading} columns={copy.compare.columns} rows={copy.compare.rows} />
            <p className="my-4 text-sm text-ink-2">{copy.compare.note}</p>
            <div className="flex flex-wrap gap-3">
              <Button href={panelHref} {...external}>{copy.compare.buttons[0]}</Button>
              <Button href={SUBSCRIPTION_ROUTE.href} variant="outline-navy">{copy.compare.buttons[1]}</Button>
            </div>
          </div>
        </section>

        <section className="section-pad bg-navy-50">
          <div className="container-au grid gap-8 lg:grid-cols-2 lg:gap-12">
            <article>
              <Title label="Business Costs and Revenue" heading={copy.earnings.heading} intro={copy.earnings.intro} />
              <Cards items={copy.earnings.items} />
              <p className="mt-4 rounded-control border border-red/15 bg-red-50 p-4 text-sm font-semibold text-navy">{copy.earnings.note}</p>
            </article>
            <article id="reseller-support" className="scroll-mt-20">
              <Title label="Reseller Support" heading={copy.support.heading} intro={copy.support.intro} />
              <Cards items={copy.support.items} />
              <div className="mt-5"><Button href={supportHref} {...external} variant="outline-navy">{copy.support.cta}</Button></div>
            </article>
          </div>
        </section>

        <section id="reseller-requirements" className="section-pad scroll-mt-16 bg-white">
          <div className="container-au">
            <div className="rounded-frame border border-line bg-navy-50 p-5 sm:p-8">
              <ShieldCheck size={31} className="mb-3 text-red" aria-hidden="true" />
              <Title label="Rights and Responsibilities" heading={copy.legal.heading} intro={copy.legal.intro} />
              <p className="mb-3 font-semibold text-navy">{copy.legal.listTitle}</p>
              <Checklist items={copy.legal.items} />
              <p className="mt-4 text-sm text-ink-2">{copy.legal.note}</p>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-navy">
                <a href="https://www.ag.gov.au/rights-and-protections/copyright/copyright-users" {...external} className="underline underline-offset-4">Australian copyright guidance</a>
                <a href="https://www.accc.gov.au/business/selling-products-and-services/consumer-rights-and-guarantees" {...external} className="underline underline-offset-4">ACCC consumer obligations</a>
              </div>
            </div>
          </div>
        </section>

        <section id="reseller-faq" className="section-pad scroll-mt-16 bg-navy-50">
          <div className="container-au">
            <div className="mx-auto max-w-4xl">
              <Title label="Reseller FAQs" heading={copy.faq.heading} />
              <div className="space-y-2">
                {copy.faq.items.map(({ question, answer }) => (
                  <details key={question} className="group rounded-control border border-line bg-white px-5 open:border-navy/30">
                    <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 py-3 font-semibold text-navy [&::-webkit-details-marker]:hidden">
                      {question}<Plus size={18} className="shrink-0 group-open:rotate-45" aria-hidden="true" />
                    </summary>
                    <p className="border-t border-line py-4 text-sm leading-relaxed text-ink-2">{answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section-pad bg-white">
          <div className="container-au">
            <div className="band-navy rounded-frame bg-navy p-6 text-white sm:p-12">
              <Desktop size={29} className="mb-3" aria-hidden="true" />
              <h2 className="heading-section max-w-3xl">{copy.close.heading}</h2>
              <div className="my-5 max-w-2xl space-y-2 text-white/85">{copy.close.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
              <div className="flex flex-wrap gap-3">
                <Button href={enquireHref} {...external}>{copy.close.buttons[0]}</Button>
                <Button href={creditsHref} {...external} variant="outline-white">{copy.close.buttons[1]}</Button>
                <Button href={supportHref} {...external} variant="outline-white" withArrow={false}>{copy.close.buttons[2]}</Button>
              </div>
              <a href={`${CONTACT_ROUTE.href}#contact-reseller`} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white/90 underline underline-offset-4">
                Other ways to get in touch<ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter page="reseller" />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: canonicalUrl("/") },
          { "@type": "ListItem", position: 2, name: "Australia IPTV Reseller", item: canonicalUrl(RESELLER_ROUTE.href) },
        ],
      }} />
    </>
  );
}
