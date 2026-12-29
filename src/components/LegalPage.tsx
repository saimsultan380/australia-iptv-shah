import type { ReactNode } from "react";
import Link from "next/link";
import { BrandWordmark } from "@/components/BrandWordmark";
import { JsonLd } from "@/components/JsonLd";
import {
  getWhatsAppUrl,
  LEGAL_LINKS,
  SUPPORT_PHONE,
} from "@/lib/legal";
import { canonicalUrl } from "@/lib/seo";

export function LegalPage({
  title,
  path,
  intro,
  children,
}: {
  title: string;
  path: (typeof LEGAL_LINKS)[number]["href"];
  intro: string;
  children: ReactNode;
}) {
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: canonicalUrl("/") },
          { "@type": "ListItem", position: 2, name: title, item: canonicalUrl(path) },
        ],
      }} />
      <header className="border-b border-line bg-white">
        <div className="container-au flex flex-wrap items-center justify-between gap-x-4 gap-y-3 py-4">
          <Link href="/" aria-label="Australia IPTV home">
            <BrandWordmark />
          </Link>
          <Link href="/" className="text-sm font-semibold text-navy hover:underline">
            Back to homepage
          </Link>
        </div>
      </header>
      <main className="container-au flex-1 py-12 sm:py-16">
        <article className="mx-auto max-w-3xl">
          <h1 className="heading-section text-navy">{title}</h1>
          <p className="copy-lead mt-4 border-b border-line pb-7 text-ink-2">{intro}</p>
          <div className="mt-8 space-y-8 text-ink-2 [&_h2]:mb-2 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-navy [&_p+p]:mt-3 [&_a]:font-semibold [&_a]:text-navy [&_a]:underline [&_a]:underline-offset-4">
            {children}
          </div>
          <div className="mt-10 rounded-frame border border-line bg-navy-50 p-5 sm:p-6 space-y-1.5">
            <p className="font-semibold text-navy">Contact Australia IPTV</p>
            <div className="text-sm">
              <a
                href={getWhatsAppUrl("Hi, I have an enquiry regarding Australia IPTV.")}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono font-medium text-navy underline underline-offset-4"
              >
                WhatsApp: {SUPPORT_PHONE}
              </a>
            </div>
          </div>
        </article>
      </main>
      <footer className="band-navy bg-navy-deep text-white">
        <nav aria-label="Legal pages" className="container-au flex flex-wrap gap-x-7 gap-y-3 py-6 text-sm">
          {LEGAL_LINKS.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={href === path ? "page" : undefined}
              className="underline-offset-4 hover:underline aria-[current=page]:underline">
              {label}
            </Link>
          ))}
        </nav>
      </footer>
    </>
  );
}
