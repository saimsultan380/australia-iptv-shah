"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

function pushAnalyticsEvent(
  eventName: string,
  params: Record<string, string | boolean | undefined>
) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    ...params,
  });
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  }
}

function getSectionContext(el: HTMLElement): string {
  const section = el.closest("section[id], footer[id], header, nav");
  if (!section) return "page";
  return (
    section.getAttribute("id") ||
    section.getAttribute("aria-label") ||
    section.tagName.toLowerCase()
  );
}

/**
 * Delegated click tracker for GTM / GA4:
 * Tracks WhatsApp clicks, primary/secondary CTA clicks, pricing device toggles,
 * device compatibility tabs, and FAQ accordion interactions.
 */
export function AnalyticsTracker() {
  useEffect(() => {
    const onDocumentClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      // 1. Track all anchor clicks (WhatsApp, CTAs, Nav, Legal)
      const anchor = target.closest("a") as HTMLAnchorElement | null;
      if (anchor) {
        const href = anchor.getAttribute("href") || "";
        const label = (anchor.textContent || "").trim().slice(0, 100);
        const section = getSectionContext(anchor);

        if (href.startsWith("https://wa.me/")) {
          pushAnalyticsEvent("whatsapp_click", {
            link_url: href,
            link_text: label,
            section,
            phone_number: "+447472434583",
          });
          return;
        }

        if (
          href.startsWith("#pricing") ||
          href.startsWith("#free-trial") ||
          href.includes("/iptv-subscription") ||
          anchor.dataset.placeholderAction
        ) {
          pushAnalyticsEvent("cta_click", {
            link_url: href,
            link_text: label,
            section,
          });
          return;
        }

        pushAnalyticsEvent("link_click", {
          link_url: href,
          link_text: label,
          section,
        });
        return;
      }

      // 2. Track interactive UI controls (pricing device toggle, device tabs, FAQ)
      const button = target.closest("button") as HTMLButtonElement | null;
      if (!button) return;

      const role = button.getAttribute("role");
      const label = (
        button.getAttribute("aria-label") ||
        button.textContent ||
        ""
      )
        .trim()
        .slice(0, 100);
      const section = getSectionContext(button);

      if (role === "radio") {
        pushAnalyticsEvent("pricing_device_select", {
          device_option: label,
          section,
        });
        return;
      }

      if (role === "tab") {
        pushAnalyticsEvent("device_tab_select", {
          tab_label: label,
          section,
        });
        return;
      }

      if (button.hasAttribute("aria-expanded")) {
        const wasExpanded = button.getAttribute("aria-expanded") === "true";
        pushAnalyticsEvent("faq_toggle", {
          question: label,
          action: wasExpanded ? "collapse" : "expand",
          section,
        });
        return;
      }

      pushAnalyticsEvent("button_click", {
        button_label: label,
        section,
      });
    };

    document.addEventListener("click", onDocumentClick, { capture: true });
    return () =>
      document.removeEventListener("click", onDocumentClick, { capture: true });
  }, []);

  return null;
}
