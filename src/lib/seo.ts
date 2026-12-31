import type { Metadata } from "next";

export const SITE_ORIGIN = "https://iptvaustralia-tv.com";
export const SITE_NAME = "Australia IPTV";
export const PRODUCTION_HOST = new URL(SITE_ORIGIN).hostname;

// Update a route's date when its content, structured data or links materially change.
export const HOME_ROUTE = { href: "/", lastModified: "2026-12-29" } as const;
export const SUBSCRIPTION_ROUTE = { href: "/iptv-subscription/", lastModified: "2026-12-29" } as const;
export const CONTACT_ROUTE = { href: "/contact/", lastModified: "2026-12-29" } as const;
export const INSTALLATION_ROUTE = { href: "/iptv-australia-installation/", lastModified: "2026-12-31" } as const;
export const RESELLER_ROUTE = { href: "/australia-iptv-reseller/", lastModified: "2026-12-31" } as const;
export const LEGAL_ROUTES = [
  {
    href: "/terms-of-service/",
    label: "Terms of Service",
    description: "Read the terms for Australia IPTV subscriptions, free trials, compatible devices, account use and consumer rights.",
    lastModified: "2026-12-28",
  },
  {
    href: "/privacy-policy/",
    label: "Privacy Policy",
    description: "Learn how Australia IPTV handles information supplied for enquiries, trials, subscriptions and support, and how to make a privacy request.",
    lastModified: "2026-12-28",
  },
  {
    href: "/refund-policy/",
    label: "Refund Policy",
    description: "Find out how to request a refund or other remedy for an Australia IPTV subscription, incorrect charge or service problem.",
    lastModified: "2026-12-28",
  },
  {
    href: "/dmca/",
    label: "DMCA Policy",
    description: "Read the Australia IPTV copyright policy and find out how to submit a copyright or DMCA takedown notice.",
    lastModified: "2026-12-28",
  },
] as const;

export const INDEXABLE_ROUTES = [HOME_ROUTE, SUBSCRIPTION_ROUTE, INSTALLATION_ROUTE, RESELLER_ROUTE, CONTACT_ROUTE];
export type SitePage = "home" | "subscription" | "contact" | "installation" | "reseller";
export const ALL_ROUTES = [...INDEXABLE_ROUTES, ...LEGAL_ROUTES];
type PagePath = (typeof ALL_ROUTES)[number]["href"];

export function canonicalUrl(path: PagePath) {
  return new URL(path, SITE_ORIGIN).href;
}

export function isPreviewEnvironment() {
  return (
    process.env.NODE_ENV !== "production" ||
    process.env.VERCEL_ENV === "preview" ||
    process.env.VERCEL_ENV === "development" ||
    (process.env.CONTEXT !== undefined && process.env.CONTEXT !== "production") ||
    process.env.SEO_NOINDEX === "1"
  );
}

const defaultSocialImage = {
  url: "/images/og-australia-iptv.png",
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "Australia IPTV",
};

export function pageMetadata(path: PagePath, title: string, description: string, socialImage = defaultSocialImage): Metadata {
  const url = canonicalUrl(path);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: "en_AU",
      type: "website",
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [socialImage],
    },
  };
}

export function legalMetadata(path: (typeof LEGAL_ROUTES)[number]["href"]): Metadata {
  const route = LEGAL_ROUTES.find((entry) => entry.href === path);
  if (!route) throw new Error(`Unknown legal route: ${path}`);
  return {
    ...pageMetadata(path, `${route.label} | ${SITE_NAME}`, route.description),
    robots: { index: false, follow: true },
  };
}
