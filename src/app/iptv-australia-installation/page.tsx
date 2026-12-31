import type { ReactNode } from "react";
import Image from "next/image";
import { Check, DeviceMobile, Monitor, Plus, Television, WarningCircle } from "@phosphor-icons/react/dist/ssr";
import { Button } from "@/components/Button";
import { JsonLd } from "@/components/JsonLd";
import { SectionHeader } from "@/components/SectionHeader";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/sections/FinalCtaAndFooter";
import { INSTALLATION_CONTENT as copy } from "@/lib/installationContent";
import { getWhatsAppUrl } from "@/lib/legal";
import { canonicalUrl, CONTACT_ROUTE, INSTALLATION_ROUTE, pageMetadata, SUBSCRIPTION_ROUTE } from "@/lib/seo";
import { DeviceFinder } from "./DeviceFinder";
import styles from "./guide.module.css";

export const metadata = pageMetadata(INSTALLATION_ROUTE.href, copy.title, copy.description, {
  url: "/images/og-iptv-installation.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "Australia IPTV installation guide for televisions, streaming sticks and mobile devices",
});

const setupHref = getWhatsAppUrl("Hi, I need help installing IPTV. My device is:");
const trialHref = getWhatsAppUrl("Hi, I'd like to request an IPTV free trial to test my setup.");
const annualHref = `${SUBSCRIPTION_ROUTE.href}#plan-12-months`;
const external = { target: "_blank", rel: "noopener noreferrer" } as const;
const jumpLinks = [
  ["choose-device", "Device guides"],
  ["compatible-players", "Compatible players"],
  ["downloader-codes", "Downloader codes"],
  ["playlist-setup", "Login and playlists"],
  ["troubleshooting", "Troubleshooting"],
  ["guide-faq", "FAQs"],
] as const;

const officialLinks: Record<string, string> = {
  "tivimate.com/apk": "https://tivimate.com/apk",
  "apk.hotplayer.app": "https://apk.hotplayer.app/",
  "iptvsmarters.com": "https://www.iptvsmarters.com/",
  "Google Play": "https://play.google.com/store/search?q=XCIPTV&c=apps",
  "https://hotplayer.app/upload": "https://hotplayer.app/upload",
  "https://www.videolan.org/vlc/": "https://www.videolan.org/vlc/",
};

function inlineLinks(text: string) {
  return text.split(/(https:\/\/hotplayer\.app\/upload|https:\/\/www\.videolan\.org\/vlc\/|tivimate\.com\/apk|apk\.hotplayer\.app|iptvsmarters\.com|^Google Play$)/g).map((part, index) => {
    const href = officialLinks[part];
    return href
      ? <a key={index} href={href} {...external} className="font-semibold text-navy underline underline-offset-4">{part}</a>
      : part;
  });
}

function Title({ label, heading, intro }: { label: string; heading: string; intro?: string }) {
  return (
    <header className="mb-6 max-w-3xl space-y-3">
      <SectionHeader label={label} />
      <h2 className="heading-section text-navy">{heading}</h2>
      {intro && <p className="copy-lead text-ink-2">{intro}</p>}
    </header>
  );
}

function Table({ data }: { data: { heading: string; columns: readonly string[]; rows: readonly (readonly string[])[] } }) {
  return (
    <div role="region" aria-label={data.heading} tabIndex={0} className="overflow-x-auto rounded-frame border border-line bg-white">
      <table className="w-full border-collapse text-left text-sm">
        <caption className="sr-only">{data.heading}</caption>
        <thead className="bg-navy text-white">
          <tr>{data.columns.map((column) => <th key={column} scope="col" className="px-4 py-3 font-semibold sm:px-5">{column}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-line">
          {data.rows.map(([name, ...values]) => (
            <tr key={name} className="even:bg-navy-50/60">
              <th scope="row" className="px-4 py-3 font-semibold text-navy sm:px-5">{name}</th>
              {values.map((value, index) => <td key={data.columns[index + 1]} className="px-4 py-3 text-ink-2 sm:px-5">{inlineLinks(value)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function List({ items, ordered = false }: { items: readonly string[]; ordered?: boolean }) {
  if (ordered) {
    return <ol className="list-decimal space-y-2 pl-6 text-sm leading-relaxed text-ink-2 marker:font-semibold marker:text-red">{items.map((item) => <li key={item}>{inlineLinks(item)}</li>)}</ol>;
  }

  return (
    <ul className="space-y-2.5 text-sm text-ink-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2">
          <Check size={17} weight="bold" className="mt-0.5 shrink-0 text-red" aria-hidden="true" />
          <span>{inlineLinks(item)}</span>
        </li>
      ))}
    </ul>
  );
}

type DeviceGuide = {
  id: string;
  heading: string;
  intro: string;
  groups: readonly { heading?: string; steps: readonly string[]; note?: string }[];
  notes: readonly string[];
  callout?: { heading: string; paragraphs: readonly string[] };
  cta?: string;
};

function Accordion({ title, id, children }: { title: string; id?: string; children: ReactNode }) {
  return (
    <details id={id} className={`group scroll-mt-24 rounded-control border border-line bg-white px-4 open:border-navy/30 sm:px-5 ${styles.accordion}`}>
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 py-3 font-semibold text-navy [&::-webkit-details-marker]:hidden">
        {title}<Plus size={18} className="shrink-0 group-open:rotate-45" aria-hidden="true" />
      </summary>
      <div className="space-y-4 border-t border-line py-4">{children}</div>
    </details>
  );
}

function Guide({ guide }: { guide: DeviceGuide }) {
  return (
    <Accordion title={guide.heading} id={guide.id}>
      <p className="text-sm leading-relaxed text-ink-2">{guide.intro}</p>
      {guide.groups.map((group) => (
        <div key={group.heading ?? group.steps[0]} className="space-y-2">
          {group.heading && <h4 className="font-display text-lg font-bold text-navy">{group.heading}</h4>}
          <List items={group.steps} ordered />
          {group.note && <p className="text-sm text-ink-2">{group.note}</p>}
        </div>
      ))}
      {guide.notes.map((note) => <p key={note} className="text-sm text-ink-2">{note}</p>)}
      {guide.callout && (
        <aside className="rounded-frame border border-red/20 bg-red-50 p-4 text-sm text-ink-2">
          <h4 className="mb-2 flex items-center gap-2 font-bold text-navy">
            <WarningCircle size={19} className="shrink-0 text-red" aria-hidden="true" />{guide.callout.heading}
          </h4>
          {guide.callout.paragraphs.map((paragraph) => <p className="mt-2" key={paragraph}>{paragraph}</p>)}
          <a href="https://developer.amazon.com/docs/fire-tv/fire-os-overview" {...external} className="mt-3 inline-block font-semibold text-navy underline">Check your model in Amazon’s Fire TV device list</a>
        </aside>
      )}
      {guide.cta && <Button href={guide.id === "firestick" ? setupHref : SUBSCRIPTION_ROUTE.href} variant="outline-navy">{guide.cta}</Button>}
    </Accordion>
  );
}

const deviceAliases: Record<string, string> = {
  firestick: "fire tv cube fire stick amazon fire os vega",
  windows: "vlc desktop computer laptop",
  mac: "vlc desktop computer macbook",
  "iphone-ipad": "ios ipados",
  samsung: "tizen",
  lg: "webos content store",
};
const finderEntries = copy.devices.flatMap((group) =>
  group.items.map(({ id, label }) => ({ id, label, terms: deviceAliases[id] })),
);
const [fireTv, smartTvs, streamingDevices, mobileDevices, computers] = copy.devices;
const guideColumns = [
  {
    id: "streaming-and-computers",
    groups: [
      { group: fireTv, Icon: Television },
      { group: streamingDevices, Icon: Monitor },
      { group: computers, Icon: Monitor },
    ],
  },
  {
    id: "smart-tvs-and-mobile",
    groups: [
      { group: smartTvs, Icon: Television },
      { group: mobileDevices, Icon: DeviceMobile },
    ],
  },
] as const;

export default function InstallationPage() {
  return (
    <>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-control focus:bg-red focus:px-4 focus:py-2 focus:text-white">Skip to main content</a>
      <SiteHeader page="installation" />
      <main id="main-content" className="flex-1 pt-16">
        <section className={styles.hero} aria-labelledby="installation-heading">
          <div className={styles.heroArt}><Image src="/images/installation-hero.webp" alt="" fill preload sizes="100vw" /></div>
          <div className="container-au relative">
            <div className={styles.heroCopy}>
              <SectionHeader label="Australia IPTV Setup Guide" onDark />
              <h1 id="installation-heading" className="heading-section">{copy.hero.heading}</h1>
              {copy.hero.paragraphs.map((paragraph) => <p key={paragraph} className="max-w-[62ch] text-sm leading-relaxed text-white/90 sm:text-base">{paragraph}</p>)}
              <div className="mt-2 flex flex-wrap gap-2.5">
                <Button href="#choose-device">Choose Your Device</Button>
                <Button href={SUBSCRIPTION_ROUTE.href} variant="outline-white" withArrow={false}>{copy.hero.buttons[0]}</Button>
              </div>
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
                <a href="#guide-trial" className="underline underline-offset-4">{copy.hero.buttons[1]}</a>
                <a href={setupHref} {...external} className="underline underline-offset-4">{copy.hero.buttons[2]}</a>
              </div>
            </div>
          </div>
        </section>

        <nav aria-label="Installation guide sections" className="border-b border-line bg-navy-50">
          <div className="container-au flex flex-wrap gap-x-6 gap-y-3 py-4 text-sm font-semibold text-navy">
            {jumpLinks.map(([id, label]) => <a key={id} href={`#${id}`} className="decoration-red underline-offset-4 hover:underline">{label}</a>)}
          </div>
        </nav>

        <section className="section-pad bg-white">
          <div className="container-au grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
            <div>
              <Title label="Before You Start" heading={copy.requirements.heading} intro={copy.requirements.intro} />
              <div className="space-y-3">
                {copy.requirements.items.map(({ title, description }) => (
                  <div className="flex items-start gap-3" key={title}>
                    <Check size={19} weight="bold" className="mt-0.5 shrink-0 text-red" aria-hidden="true" />
                    <div><h3 className="font-semibold text-navy">{title}</h3><p className="text-sm text-ink-2">{description}</p></div>
                  </div>
                ))}
              </div>
              <div className="mt-5"><Button href={SUBSCRIPTION_ROUTE.href}>{copy.requirements.cta}</Button></div>
            </div>
            <Image src="/images/installation-setup.webp" alt="A streaming stick, remote and phone with a setup checkmark." width={1200} height={900} sizes="(min-width: 1024px) 42vw, 90vw" className="mx-auto h-auto w-full max-w-[480px]" />
          </div>
        </section>

        <section id="choose-device" className="section-pad scroll-mt-16 bg-navy-50">
          <div className="container-au">
            <Title label="Device Finder" heading="Choose your streaming device" intro="Find instructions for your device or player. You can also browse the guides by device type." />
            <DeviceFinder devices={finderEntries} />
            <nav aria-label="Device groups" className="my-6 flex flex-wrap gap-2">
              {copy.devices.map((group) => <a key={group.id} href={`#${group.id}`} className="rounded-control border border-line bg-white px-3 py-2 text-sm font-semibold text-navy hover:border-navy">{group.heading}</a>)}
            </nav>
            <div className="grid items-start gap-5 lg:grid-cols-2">
              {guideColumns.map((column) => (
                <div key={column.id} className="grid min-w-0 gap-5">
                  {column.groups.map(({ group, Icon }) => (
                    <section id={group.id} key={group.id} className="scroll-mt-24 rounded-frame border border-line bg-white p-4 sm:p-6">
                      <header className="mb-4 flex items-center gap-3">
                        <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-control bg-red-50 text-red"><Icon size={22} aria-hidden="true" /></span>
                        <h3 className="font-display text-xl font-bold text-navy">{group.heading}</h3>
                      </header>
                      <div className="space-y-2">{group.items.map((guide) => <Guide key={guide.id} guide={guide} />)}</div>
                    </section>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="compatible-players" className="section-pad scroll-mt-16 bg-white">
          <div className="container-au grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
            <div className="lg:sticky lg:top-24">
              <Title label="Compatibility" heading={copy.compatible.heading} intro={copy.compatible.intro} />
              <Image src="/images/iptv-compatible-devices.webp" alt="Desktop monitor, laptop, tablet and phone with streaming content." width={1200} height={800} sizes="(min-width: 1024px) 42vw, 90vw" className="mb-5 h-auto w-full" />
              <p className="text-sm text-ink-2">{copy.compatible.note}</p>
            </div>
            <Table data={copy.compatible} />
          </div>
        </section>

        <section id="downloader-codes" className="section-pad scroll-mt-16 bg-navy-50">
          <div className="container-au">
            <Title label="Official Downloads" heading={copy.downloads.heading} intro={copy.downloads.intro} />
            <Table data={copy.downloads} />
            <div className="mt-4 space-y-2 text-sm text-ink-2">{copy.downloads.notes.map((note) => <p key={note}>{note}</p>)}</div>
          </div>
        </section>

        <section id="playlist-setup" className="section-pad scroll-mt-16 bg-white">
          <div className="container-au">
            <Title label="Subscription Login" heading={copy.connection.compare.heading} intro={copy.connection.compare.intro} />
            <div className="mb-6 grid items-stretch gap-4 lg:grid-cols-2">
              <article className="space-y-3 rounded-frame border border-line bg-navy-50 p-5 sm:p-7">
                <h3 className="font-display text-xl font-bold text-navy">{copy.connection.xtream.heading}</h3>
                <p className="text-sm text-ink-2">{copy.connection.xtream.intro}</p>
                <p className="text-sm font-semibold text-navy">{copy.connection.xtream.listTitle}</p>
                <List items={copy.connection.xtream.required} />
                <h4 className="font-semibold text-navy">{copy.connection.xtream.stepTitle}</h4>
                <List items={copy.connection.xtream.steps} ordered />
                <p className="text-sm text-ink-2">{copy.connection.xtream.note}</p>
              </article>
              <article className="space-y-3 rounded-frame border border-line bg-navy-50 p-5 sm:p-7">
                <h3 className="font-display text-xl font-bold text-navy">{copy.connection.m3u.heading}</h3>
                <p className="text-sm text-ink-2">{copy.connection.m3u.intro}</p>
                <List items={copy.connection.m3u.steps} ordered />
                <p className="text-sm font-semibold text-navy">{copy.connection.m3u.note}</p>
              </article>
            </div>
            <Table data={copy.connection.compare} />
            <p className="mt-3 text-sm text-ink-2">{copy.connection.compare.note}</p>
            <div className="mt-7">
              <Accordion title={copy.connection.epg.heading} id="epg">
                <p className="text-sm text-ink-2">{copy.connection.epg.intro}</p>
                <List items={copy.connection.epg.steps} ordered />
                <p className="text-sm text-ink-2">{copy.connection.epg.note}</p>
              </Accordion>
            </div>
          </div>
        </section>

        <section id="internet-speed" className="section-pad scroll-mt-16 bg-navy-50">
          <div className="container-au grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <Title label="Connection Requirements" heading={copy.internet.heading} intro={copy.internet.intro} />
              <Table data={copy.internet} />
            </div>
            <aside className="rounded-frame border border-line bg-white p-5 sm:p-7">
              <h3 className="mb-3 font-display text-xl font-bold text-navy">{copy.internet.tipsTitle}</h3>
              <List items={copy.internet.tips} />
              <p className="mt-4 text-sm text-ink-2">{copy.internet.note}</p>
            </aside>
          </div>
        </section>

        <section id="troubleshooting" className="section-pad scroll-mt-16 bg-white">
          <div className="container-au">
            <Title label="Troubleshooting" heading={copy.problems.heading} intro={copy.problems.intro} />
            <Table data={copy.problems} />
            <p className="my-4 text-sm text-ink-2">{copy.problems.note}</p>
            <Button href={`${CONTACT_ROUTE.href}#technical-support`} variant="outline-navy">{copy.problems.cta}</Button>
          </div>
        </section>

        <section id="guide-plans" className="section-pad scroll-mt-16 bg-navy-50">
          <div className="container-au grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <Title label="Subscription Plans" heading={copy.plans.heading} intro={copy.plans.intro} />
              <p className="mb-4 text-sm text-ink-2">{copy.plans.note}</p>
              <div className="flex flex-wrap gap-3">
                <Button href={SUBSCRIPTION_ROUTE.href}>{copy.plans.buttons[0]}</Button>
                <Button href={annualHref} variant="outline-navy">{copy.plans.buttons[1]}</Button>
              </div>
            </div>
            <Table data={copy.plans} />
          </div>
        </section>

        <section className="section-pad bg-white">
          <div className="container-au grid gap-5 lg:grid-cols-2">
            <article id="guide-trial" className="scroll-mt-20 rounded-frame border border-line bg-red-50 p-6 sm:p-8">
              <Title label="Free Trial" heading={copy.trial.heading} intro={copy.trial.intro} />
              <p className="mb-4 text-sm text-ink-2">{copy.trial.note}</p>
              <Image src="/images/iptv-free-trial.webp" alt="A TV and phone ready to test streaming." width={1280} height={960} sizes="(min-width: 1024px) 32vw, 85vw" className="mx-auto mb-5 h-auto w-full max-w-[330px]" />
              <Button href={trialHref} {...external}>{copy.trial.cta}</Button>
            </article>
            <article className="rounded-frame border border-line bg-navy-50 p-6 sm:p-8">
              <Title label="Installation Assistance" heading={copy.support.heading} intro={copy.support.intro} />
              <p className="mb-3 font-semibold text-navy">{copy.support.listTitle}</p>
              <List items={copy.support.items} />
              <p className="my-4 text-sm text-ink-2">{copy.support.note}</p>
              <div className="flex flex-wrap gap-3">
                <Button href={setupHref} {...external}>{copy.support.buttons[0]}</Button>
                <Button href={CONTACT_ROUTE.href} variant="outline-navy">{copy.support.buttons[1]}</Button>
              </div>
            </article>
          </div>
        </section>

        <section id="guide-faq" className="section-pad scroll-mt-16 bg-navy-50">
          <div className="container-au">
            <div className="mx-auto max-w-4xl">
              <Title label="Installation Help" heading={copy.faq.heading} />
              <div className="space-y-2">
                {copy.faq.items.map(({ question, answer }) => (
                  <Accordion key={question} title={question}><p className="text-sm leading-relaxed text-ink-2">{inlineLinks(answer)}</p></Accordion>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section-pad bg-white">
          <div className="container-au">
            <div className="band-navy rounded-frame bg-navy p-6 text-white sm:p-12">
              <h2 className="heading-section max-w-3xl">{copy.close.heading}</h2>
              <div className="my-5 max-w-2xl space-y-2 text-white/85">{copy.close.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
              <div className="flex flex-wrap gap-3">
                <Button href={SUBSCRIPTION_ROUTE.href}>{copy.close.buttons[0]}</Button>
                <Button href={annualHref} variant="outline-white">{copy.close.buttons[1]}</Button>
                <Button href="#guide-trial" variant="outline-white" withArrow={false}>{copy.close.buttons[2]}</Button>
                <Button href={CONTACT_ROUTE.href} variant="outline-white" withArrow={false}>{copy.close.buttons[3]}</Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter page="installation" />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: canonicalUrl("/") },
          { "@type": "ListItem", position: 2, name: "IPTV Installation Guide", item: canonicalUrl(INSTALLATION_ROUTE.href) },
        ],
      }} />
    </>
  );
}
