import type { Metadata } from "next";
import Link from "next/link";
import { BrandWordmark } from "@/components/BrandWordmark";
import { CONTACT_ROUTE } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Page Not Found | Australia IPTV",
  description: "This page could not be found. Return to Australia IPTV to explore plans, free trials and support.",
};

export default function NotFound() {
  return (
    <main className="container-au flex flex-1 items-center py-16 sm:py-24">
      <div className="mx-auto w-full max-w-2xl rounded-frame border border-line bg-navy-50 p-6 sm:p-12">
        <Link href="/" aria-label="Australia IPTV home">
          <BrandWordmark />
        </Link>
        <p className="label-mono mt-8 text-red">Error 404</p>
        <h1 className="heading-section mt-2 text-navy">Page not found</h1>
        <p className="copy-lead mt-4 text-ink-2">The page may have moved or the address may be incorrect.</p>
        <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-4 text-sm font-semibold">
          <Link href="/" className="rounded-control bg-red px-5 py-3 text-white hover:bg-red-hover">
            Back to homepage
          </Link>
          <Link href="/#pricing" className="text-navy underline-offset-4 hover:underline">View plans</Link>
          <Link href="/#free-trial" className="text-navy underline-offset-4 hover:underline">Free trial</Link>
          <Link href={CONTACT_ROUTE.href} className="text-navy underline-offset-4 hover:underline">Contact support</Link>
        </div>
      </div>
    </main>
  );
}
