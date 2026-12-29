"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { List, X } from "@phosphor-icons/react";
import { BrandWordmark } from "@/components/BrandWordmark";
import { Button } from "@/components/Button";
import { CONTACT_ROUTE, SUBSCRIPTION_ROUTE } from "@/lib/seo";

const NAV_LINKS = [
  { label: "Plans", href: "#pricing" },
  { label: "Entertainment", href: "#entertainment" },
  { label: "Live Sports", href: "#live-sports" },
  { label: "How to Buy", href: "#how-to-buy" },
  { label: "Devices", href: "#devices" },
  { label: "Reseller", href: "#reseller" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: CONTACT_ROUTE.href },
] as const;

const SUBSCRIPTION_ANCHORS: Record<string, string> = {
  "#entertainment": "#included",
  "#how-to-buy": "#subscription-setup",
  "#devices": "#supported-devices",
  "#faq": "#subscription-faq",
};

export function SiteHeader({ page = "home" }: { page?: "home" | "subscription" | "contact" }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const subscriptionPage = page === "subscription";
  const plansHref = subscriptionPage ? "#plans" : SUBSCRIPTION_ROUTE.href;
  const trialHref = subscriptionPage ? "#subscription-trial" : page === "contact" ? "#contact-trial" : "#free-trial";
  const navLinks = NAV_LINKS.map((item) => ({
    ...item,
    href: item.label === "Plans"
      ? plansHref
      : item.href.startsWith("#") && page !== "home"
        ? (subscriptionPage ? SUBSCRIPTION_ANCHORS[item.href] : undefined) ?? `/${item.href}`
        : item.href,
    current: page === "contact" && item.href === CONTACT_ROUTE.href,
  }));

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    if (mobileOpen) {
      window.addEventListener("keydown", onKeyDown);
    }
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-white text-navy">
      <div className="container-au flex h-16 items-center justify-between gap-3">
        <a
          href={page === "home" ? "#top" : "/"}
          aria-label="Australia IPTV home"
          onClick={() => setMobileOpen(false)}
        >
          <BrandWordmark />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-5"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={item.current ? "page" : undefined}
              className="py-1 text-[14px] font-medium text-ink hover:text-navy border-b-2 border-transparent hover:border-red transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden sm:flex ml-auto xl:ml-0 items-center gap-2">
          <Button
            size="sm"
            variant="outline-navy"
            href={trialHref}
            withArrow={false}
            className="hidden min-[1340px]:inline-flex"
          >
            Get IPTV Free Trial
          </Button>
          <Button
            size="sm"
            variant="primary"
            href={plansHref}
            onClick={() => setMobileOpen(false)}
          >
            Buy AU IPTV Subscription
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex xl:hidden h-9 w-9 items-center justify-center rounded-control border border-line text-navy hover:bg-navy-50"
        >
          {mobileOpen ? (
            <X size={19} weight="regular" />
          ) : (
            <List size={19} weight="regular" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="xl:hidden max-h-[calc(100dvh-64px)] overflow-y-auto border-b border-line bg-white text-ink shadow-device"
          >
            <nav
              aria-label="Mobile navigation"
              className="container-au py-4 flex flex-col gap-0.5"
            >
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={item.current ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className="flex h-10 items-center justify-between rounded-control px-3 font-display text-[15px] font-semibold text-navy hover:bg-navy-50"
                >
                  <span>{item.label}</span>
                  <span className="text-red font-mono text-xs">→</span>
                </a>
              ))}

              <div className="mt-3 pt-3 border-t border-line flex flex-wrap gap-2.5">
                <Button
                  size="sm"
                  variant="primary"
                  href={plansHref}
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 min-w-[160px]"
                >
                  Buy AU IPTV Subscription
                </Button>
                <Button
                  size="sm"
                  variant="outline-navy"
                  href={trialHref}
                  withArrow={false}
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 min-w-[140px]"
                >
                  Get IPTV Free Trial
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
