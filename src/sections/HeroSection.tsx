"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Button } from "@/components/Button";
import { SectionHeader } from "@/components/SectionHeader";
import { HERO_CONTENT } from "@/lib/siteContent";
import { SUBSCRIPTION_ROUTE } from "@/lib/seo";
import styles from "./HeroSection.module.css";

const slides = [
  { image: "football", focus: "59%", mobile: "93%" },
  { image: "hero-streaming-devices", focus: "80%", mobile: "100%" },
  { image: "hero-rugby", focus: "63%", mobile: "94%" },
  { image: "cricket-night", focus: "43%", mobile: "78%" },
];

const titleAccent = "AU IPTV";
const titleStart = HERO_CONTENT.h1.slice(0, -titleAccent.length);

export function HeroSection() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;

    const syncRotation = () => {
      window.clearInterval(timer);
      if (!preference.matches) {
        timer = window.setInterval(() => {
          setActive(index => (index + 1) % slides.length);
        }, 7000);
      }
    };

    syncRotation();
    preference.addEventListener("change", syncRotation);
    return () => {
      window.clearInterval(timer);
      preference.removeEventListener("change", syncRotation);
    };
  }, []);

  return (
    <section id="top" aria-labelledby="hero-title" className={styles.hero}>
      <div className={styles.stage}>
        <div className={styles.art}>
          {slides.map(({ image, focus, mobile }, index) => (
            <Image
              key={image}
              src={`/images/${image}.webp`}
              alt=""
              fill
              sizes="100vw"
              preload={index === 0}
              data-active={index === active}
              style={{ "--focus": focus, "--mobile": mobile } as React.CSSProperties}
            />
          ))}
        </div>
        <div className="container-au">
          <div className={styles.copy}>
            <SectionHeader label="Australian IPTV Streaming" onDark />
            <h1 id="hero-title">{titleStart}<span>{titleAccent}</span></h1>
            {HERO_CONTENT.paragraphs.map(text => <p key={text}>{text}</p>)}
            <div className={styles.actions}>
              <Button size="md" href={SUBSCRIPTION_ROUTE.href}>{HERO_CONTENT.primaryCta}</Button>
              <Button size="md" variant="outline-white" href="#free-trial" withArrow={false}>
                {HERO_CONTENT.secondaryCta}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
