import Image from "next/image";
import {
  ArrowRight, Broadcast, Check, ClipboardText, CreditCard, Devices, Headset,
  Key, Plus, Repeat, ShoppingBag, Ticket, WarningCircle, WhatsappLogo, WifiHigh,
} from "@phosphor-icons/react/dist/ssr";
import { Button } from "@/components/Button";
import { JsonLd } from "@/components/JsonLd";
import { SectionHeader } from "@/components/SectionHeader";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/sections/FinalCtaAndFooter";
import { CONTACT_CONTENT as copy } from "@/lib/contactContent";
import { getWhatsAppUrl } from "@/lib/legal";
import { canonicalUrl, CONTACT_ROUTE, INSTALLATION_ROUTE, pageMetadata, RESELLER_ROUTE, SUBSCRIPTION_ROUTE } from "@/lib/seo";
import { ContactEnquiryForm } from "./ContactEnquiryForm";
import styles from "./contact.module.css";

export const metadata = pageMetadata(CONTACT_ROUTE.href, copy.title, copy.description, {
  url: "/images/og-contact.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "Australia IPTV technical support",
});

const chatHref = getWhatsAppUrl("Hi, I have an enquiry about Australia IPTV.");
const techHref = getWhatsAppUrl("Hi, I need technical help with my IPTV service.");
const setupHref = getWhatsAppUrl("Hi, I need help setting up IPTV on my device.");
const trialHref = getWhatsAppUrl("Hi, I'd like to request an IPTV free trial.");
const resellerHref = getWhatsAppUrl("Hi, I'm interested in the IPTV reseller programme.");
const external = { target: "_blank", rel: "noopener noreferrer" } as const;
const topicIcons = [ShoppingBag, Ticket, Devices, WifiHigh, WarningCircle, Key, Repeat, Headset, CreditCard, Broadcast] as const;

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

function Table({ columns, rows, label }: { columns: readonly string[]; rows: readonly (readonly string[])[]; label: string }) {
  return (
    <div role="region" aria-label={label} tabIndex={0} className="overflow-x-auto rounded-frame border border-line bg-white">
      <table className="w-full border-collapse text-left text-sm">
        <caption className="sr-only">{label}</caption>
        <thead className="bg-navy text-white">
          <tr>{columns.map((column) => <th key={column} scope="col" className="px-4 py-3 font-semibold">{column}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map(([name, value]) => (
            <tr key={name} className="even:bg-navy-50/70">
              <th scope="row" className="px-4 py-3 font-semibold text-navy">{name}</th>
              <td className="px-4 py-3 text-ink-2">{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ContactPage() {
  return (
    <>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-control focus:bg-red focus:px-4 focus:py-2 focus:text-white">
        Skip to main content
      </a>
      <SiteHeader page="contact" />
      <main id="main-content" className="flex-1 pt-16">
        <section className={styles.hero} aria-labelledby="contact-title">
          <div className={styles.heroArt}>
            <Image src="/images/contact-hero.webp" alt="" fill preload sizes="100vw" />
          </div>
          <div className="container-au relative">
            <div className={styles.heroCopy}>
              <SectionHeader label="Australia IPTV Support" onDark />
              <h1 id="contact-title" className="heading-section">{copy.hero.heading}</h1>
              {copy.hero.paragraphs.map((paragraph) => <p key={paragraph} className="text-sm leading-relaxed text-white/90 sm:text-base">{paragraph}</p>)}
              <div className="mt-3 flex flex-wrap gap-3">
                <Button href={chatHref} {...external}>{copy.hero.whatsapp}</Button>
                <Button href="#contact-form" variant="outline-white" withArrow={false}>{copy.hero.form}</Button>
              </div>
            </div>
          </div>
        </section>

        <section className="section-pad bg-white">
          <div className="container-au">
            <Title label="Get in Touch" heading={copy.channels.heading} intro={copy.channels.intro} />
            <div className="grid gap-4 sm:grid-cols-2">
              {([
                { ...copy.channels.whatsapp, icon: WhatsappLogo, href: chatHref },
                { ...copy.channels.form, icon: ClipboardText, href: "#contact-form" },
              ]).map(({ title, description, cta, icon: Icon, href }) => (
                <article key={title} className="rounded-frame border border-line bg-navy-50 p-5 sm:p-7">
                  <Icon size={28} weight="duotone" className="mb-3 text-red" aria-hidden="true" />
                  <h3 className="font-display text-xl font-bold text-navy">{title}</h3>
                  <p className="my-3 text-sm leading-relaxed text-ink-2">{description}</p>
                  <Button variant="outline-navy" href={href} {...(href === chatHref ? external : {})}>{cta}</Button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact-form" className="section-pad scroll-mt-16 bg-navy-50">
          <div className="container-au grid items-start gap-8 lg:grid-cols-[1.3fr_1fr] lg:gap-12">
            <div className="min-w-0 rounded-frame border border-line bg-white p-5 sm:p-8">
              <Title label="Contact Form" heading={copy.form.heading} intro={copy.form.intro} />
              <ContactEnquiryForm copy={copy.form} />
            </div>
            <aside>
              <Title label="Before You Get in Touch" heading={copy.info.heading} intro={copy.info.intro} />
              <div className="space-y-4">
                {copy.info.groups.map((group) => (
                  <div key={group.title} className="rounded-frame border border-line bg-white p-5">
                    <h3 className="mb-3 font-display text-lg font-bold text-navy">{group.title}</h3>
                    <Checklist items={group.items} />
                  </div>
                ))}
              </div>
              <p className="mt-4 rounded-control bg-red-50 px-4 py-3 text-sm font-semibold text-navy">{copy.info.warning}</p>
            </aside>
          </div>
        </section>

        <section id="support-topics" className="section-pad scroll-mt-16 bg-white">
          <div className="container-au">
            <Title label="Support Topics" heading={copy.help.heading} intro={copy.help.intro} />
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {copy.help.items.map((item, index) => {
                const Icon = topicIcons[index];
                return (
                  <article key={item.title} className="rounded-frame border border-line bg-white p-5">
                    <span className="mb-3 inline-flex size-10 items-center justify-center rounded-control bg-red-50 text-red">
                      <Icon size={21} weight="duotone" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-lg font-bold leading-tight text-navy">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-2">{item.description}</p>
                  </article>
                );
              })}
            </div>
            <div className="mt-6"><Button href={chatHref} {...external}>{copy.help.cta}</Button></div>
          </div>
        </section>

        <section className="section-pad bg-navy-50">
          <div className="container-au grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <Title label="Subscriptions and Activation" heading={copy.plans.heading} intro={copy.plans.intro} />
              <p className="mb-5 text-ink-2">{copy.plans.note}</p>
              <div className="flex flex-wrap gap-3">
                <Button href={SUBSCRIPTION_ROUTE.href}>{copy.plans.buttons[0]}</Button>
                <Button href={getWhatsAppUrl("Hi, I'd like help ordering an IPTV subscription.")} {...external} variant="outline-navy">{copy.plans.buttons[1]}</Button>
              </div>
            </div>
            <Table columns={copy.plans.columns} rows={copy.plans.rows} label="IPTV subscription prices in AUD" />
          </div>
        </section>

        <section id="technical-support" className="section-pad scroll-mt-16 bg-white">
          <div className="container-au">
            <div className="grid items-center gap-7 lg:grid-cols-2 lg:gap-12">
              <div>
                <Title label="Troubleshooting" heading={copy.outage.heading} intro={copy.outage.intro} />
                <p className="mb-3 font-semibold text-navy">{copy.outage.listTitle}</p>
                <Checklist items={copy.outage.items} />
                <p className="mt-4 text-sm text-ink-2">{copy.outage.note}</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Button href={getWhatsAppUrl("Hi, my IPTV is down or channels are not working.")} {...external}>{copy.outage.buttons[0]}</Button>
                  <Button href="#contact-form" variant="outline-navy">{copy.outage.buttons[1]}</Button>
                </div>
              </div>
              <Image src="/images/contact-technical.webp" alt="A Wi-Fi router, a phone displaying a wireless symbol, and a streaming remote." width={1200} height={900} sizes="(min-width: 1024px) 44vw, 90vw" className="mx-auto h-auto w-full max-w-[550px]" />
            </div>
            <div className="mt-10 rounded-frame border border-line bg-navy-50 p-5 sm:p-8">
              <Title label="Playback Issues" heading={copy.playback.heading} intro={copy.playback.intro} />
              <div className="grid gap-5 lg:grid-cols-2">
                <div>
                  <p className="mb-3 font-semibold text-navy">{copy.playback.listTitle}</p>
                  <Checklist items={copy.playback.items} />
                </div>
                <div className="lg:self-end">
                  <p className="mb-4 text-ink-2">{copy.playback.note}</p>
                  <Button href={techHref} {...external} variant="outline-navy">{copy.playback.cta}</Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="installation-support" className="section-pad scroll-mt-16 bg-navy-50">
          <div className="container-au grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <Title label="Device Setup" heading={copy.install.heading} intro={copy.install.intro} />
              <Image src="/images/iptv-compatible-devices.webp" alt="Desktop, laptop, tablet and phone with different streaming scenes." width={1200} height={800} sizes="(min-width: 1024px) 44vw, 90vw" className="mb-5 h-auto w-full max-w-[510px]" />
              <div className="flex flex-wrap gap-3">
                <Button href={INSTALLATION_ROUTE.href} variant="outline-navy">{copy.install.buttons[0]}</Button>
                <Button href={setupHref} {...external}>{copy.install.buttons[1]}</Button>
              </div>
            </div>
            <div>
              <Table columns={copy.install.columns} rows={copy.install.rows} label="Devices and compatible players" />
              <p className="mt-3 text-sm text-ink-2">{copy.install.note}</p>
            </div>
          </div>
        </section>

        <section className="section-pad bg-white">
          <div className="container-au grid items-stretch gap-5 lg:grid-cols-2">
            <article id="contact-trial" className="scroll-mt-20 overflow-hidden rounded-frame border border-line bg-red-50 p-6 sm:p-8">
              <Title label="Free Trial" heading={copy.trial.heading} />
              <div className="space-y-3 text-ink-2">{copy.trial.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
              <Image src="/images/iptv-free-trial.webp" alt="A television and phone ready for a streaming trial." width={1280} height={960} sizes="(min-width: 1024px) 36vw, 82vw" className="mx-auto my-5 h-auto w-full max-w-[350px]" />
              <Button href={trialHref} {...external}>{copy.trial.cta}</Button>
            </article>
            <article id="contact-reseller" className="scroll-mt-20 overflow-hidden rounded-frame border border-line bg-navy-50 p-6 sm:p-8">
              <Title label="Reseller Enquiries" heading={copy.reseller.heading} />
              <div className="space-y-3 text-ink-2">{copy.reseller.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
              <Image src="/images/iptv-reseller.webp" alt="Illustrative reseller dashboard with a red growth arrow." width={1280} height={960} sizes="(min-width: 1024px) 36vw, 82vw" className="mx-auto my-5 h-auto w-full max-w-[350px]" />
              <div className="flex flex-wrap gap-3">
                <Button href={RESELLER_ROUTE.href} variant="outline-navy">{copy.reseller.buttons[0]}</Button>
                <Button href={resellerHref} {...external}>{copy.reseller.buttons[1]}</Button>
              </div>
            </article>
          </div>
        </section>

        <section id="contact-faq" className="section-pad scroll-mt-16 bg-navy-50">
          <div className="container-au">
            <div className="mx-auto max-w-4xl">
              <Title label="Customer Support FAQs" heading={copy.faq.heading} />
              <div className="overflow-hidden rounded-frame border border-line bg-white">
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
              <div className="my-5 max-w-2xl space-y-2 text-white/85">{copy.close.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
              <div className="flex flex-wrap gap-3">
                <Button href={chatHref} {...external}>{copy.close.buttons[0]}</Button>
                <Button href={SUBSCRIPTION_ROUTE.href} variant="outline-white">{copy.close.buttons[1]}</Button>
                <Button href={trialHref} {...external} variant="outline-white" withArrow={false}>{copy.close.buttons[2]}</Button>
              </div>
              <a href="#contact-form" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white/90 underline underline-offset-4">
                Use the contact form <ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter page="contact" />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: canonicalUrl("/") },
          { "@type": "ListItem", position: 2, name: "Contact", item: canonicalUrl(CONTACT_ROUTE.href) },
        ],
      }} />
    </>
  );
}
