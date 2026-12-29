import { FAQ_CONTENT, SEO_CONTENT } from "@/lib/siteContent";
import { canonicalUrl, pageMetadata, SITE_NAME } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { MotionOrchestrator } from "@/components/MotionOrchestrator";
import { SiteHeader } from "@/components/SiteHeader";
import { HeroSection } from "@/sections/HeroSection";
import { MarqueeBand } from "@/sections/MarqueeBand";
import { ProviderSection } from "@/sections/ProviderSection";
import { EntertainmentSection } from "@/sections/EntertainmentSection";
import { PricingSection } from "@/sections/PricingSection";
import { LiveSportsSection } from "@/sections/LiveSportsSection";
import { HowToBuySection } from "@/sections/HowToBuySection";
import { FreeTrialSection } from "@/sections/FreeTrialSection";
import { WhyChooseSection } from "@/sections/WhyChooseSection";
import { DevicesSection } from "@/sections/DevicesSection";
import { StreamingQualitySection } from "@/sections/StreamingQualitySection";
import { CitiesCoverageSection } from "@/sections/CitiesCoverageSection";
import { ResellerSection } from "@/sections/ResellerSection";
import { FaqSection } from "@/sections/FaqSection";
import { FinalCtaAndFooter } from "@/sections/FinalCtaAndFooter";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_CONTENT.items.map((item) => ({
    "@type": "Question",
    name: item.question.replace(/^\d+\.\s*/, ""),
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export const metadata = pageMetadata("/", SEO_CONTENT.title, SEO_CONTENT.description);

const homeUrl = canonicalUrl("/");
const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${homeUrl}#organization`,
      name: SITE_NAME,
      url: homeUrl,
      logo: {
        "@type": "ImageObject",
        url: new URL("/images/australia-iptv-flag-mark.png", homeUrl).href,
        width: 384,
        height: 384,
      },
    },
    {
      "@type": "WebSite",
      "@id": `${homeUrl}#website`,
      name: SITE_NAME,
      alternateName: ["AU IPTV", "iptvaustralia-tv.com"],
      url: homeUrl,
      inLanguage: "en-AU",
      publisher: { "@id": `${homeUrl}#organization` },
    },
  ],
};

export default function HomePage() {
  return (
    <SmoothScrollProvider>
      <MotionOrchestrator />

      {/* Skip Link for Keyboard Accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-control focus:bg-red focus:px-4 focus:py-2.5 focus:font-sans focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <SiteHeader />

      <main id="main-content" className="flex-1">
        <HeroSection />
        <MarqueeBand />
        <ProviderSection />
        <EntertainmentSection />
        <PricingSection />
        <LiveSportsSection />
        <HowToBuySection />
        <FreeTrialSection />
        <WhyChooseSection />
        <DevicesSection />
        <StreamingQualitySection />
        <CitiesCoverageSection />
        <ResellerSection />
        <FaqSection />
      </main>

      <FinalCtaAndFooter />

      <JsonLd data={siteJsonLd} />
      <JsonLd data={faqJsonLd} />
    </SmoothScrollProvider>
  );
}
