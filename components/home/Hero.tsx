"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { getPhoto } from "@/content/projects";
import { SplitWords } from "@/components/motion/SplitWords";

// Three views of one stone-and-brass apartment: the only 2048px sources,
// and one tone family, so the crossfade never jumps between moods.
const SLIDES = ["lounge-brass-chandelier", "living-room-marble-credenza", "living-room-evening"].map(getPhoto);
const INTERVAL_MS = 6000;

/**
 * The photographs change on their own every six seconds with a crossfade.
 * Rotation stops only while the tab is hidden. The pause link is there
 * because WCAG 2.2.2 requires a way to stop content that moves by itself.
 */
export function Hero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const onVisibility = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    if (paused || hidden) return;
    const timer = window.setTimeout(() => setActive((current) => (current + 1) % SLIDES.length), INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [active, paused, hidden]);

  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="wrapper">
      <div className="hero-top">
        <h1 id="hero-heading" className="display" data-reveal="words-load"><SplitWords text="We design, make and finish luxury interiors from our own factory in Mumbai." /></h1>
        <div data-reveal="fade">
          <p className="lede">For over 11 years, one team has handled the design, carpentry and site work for homes, wardrobes and kitchens, hotels and workplaces.</p>
          <div className="hero-actions">
            <Link href="/projects" className="button">View our projects</Link>
            <Link href="/contact" className="button-outline">Start a project</Link>
          </div>
        </div>
      </div>
      <div className="hero-frame" role="group" aria-roledescription="slideshow" aria-label="Photographs of a finished apartment">
        {SLIDES.map((photo, index) => (
          <div key={photo.id} className={index === active ? "hero-slide is-active" : "hero-slide"} aria-hidden={index !== active}>
            <Photo photo={photo} eager={index === 0} sizes="(min-width: 1024px) 100vw, calc(100vw - 48px)" className="h-full w-full" />
          </div>
        ))}
      </div>
      <div className="hero-meta">
        <p className="note">{SLIDES[active].caption}</p>
        <button type="button" className="hero-toggle" onClick={() => setPaused(!paused)}>
          {paused ? "Play slideshow" : "Pause slideshow"}
        </button>
      </div>
      </div>
    </section>
  );
}
