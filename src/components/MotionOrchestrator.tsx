"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Global scroll choreography using transform, opacity, and clip-path only (60fps).
 * Respects prefers-reduced-motion and cleans up all ScrollTriggers on unmount.
 */
export function MotionOrchestrator() {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      return;
    }

    const ctx = gsap.context(() => {
      // 1. Masked section headline & intro reveals
      const headings = gsap.utils.toArray<HTMLElement>("[data-reveal='heading']");
      headings.forEach((el) => {
        gsap.fromTo(
          el,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          }
        );
      });

      // 2. Bento & card grid clip-path stagger wipes
      const staggerGroups = gsap.utils.toArray<HTMLElement>(
        "[data-reveal-group]"
      );
      staggerGroups.forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>("[data-reveal-item]");
        if (!items.length) return;

        gsap.fromTo(
          items,
          {
            opacity: 0,
            y: 22,
            clipPath: "inset(8% 0% 0% 0% round 20px)",
          },
          {
            opacity: 1,
            y: 0,
            clipPath: "inset(0% 0% 0% 0% round 20px)",
            duration: 0.68,
            stagger: 0.06,
            ease: "power3.out",
            clearProps: "clipPath,transform",
            scrollTrigger: {
              trigger: group,
              start: "top 86%",
              once: true,
            },
          }
        );
      });

      // 3. Full-bleed Navy bands inset clip-path expansion
      const navyBands = gsap.utils.toArray<HTMLElement>("[data-navy-expand]");
      navyBands.forEach((band) => {
        gsap.fromTo(
          band,
          { clipPath: "inset(0% 2.5% 0% 2.5% round 20px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 0px)",
            ease: "none",
            scrollTrigger: {
              trigger: band,
              start: "top 92%",
              end: "top 38%",
              scrub: 0.35,
            },
          }
        );
      });

      // 4. Oversized numerals entrance
      const numerals = gsap.utils.toArray<HTMLElement>("[data-reveal='numeral']");
      numerals.forEach((num) => {
        gsap.fromTo(
          num,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: num,
              start: "top 90%",
              once: true,
            },
          }
        );
      });
    });

    return () => {
      ctx.revert();
    };
  }, []);

  return null;
}
