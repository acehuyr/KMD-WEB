"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { GALLERY, getPhoto } from "@/content/projects";
import { PINNABLE, useMediaQuery } from "@/lib/use-media-query";

// The daylight family (white marble, pale timber, soft grey), so the row
// reads as one set. None of these appear elsewhere on the homepage.
// `h` is the photograph's height as a share of the row; `low` hangs it
// from the bottom edge instead of the top.
const ROOMS = [
  { id: "entrance-brass-screen", h: 1 },
  { id: "bathroom-sculpted-white", h: 0.68, low: true },
  { id: "arched-arrival-gallery", h: 1 },
  { id: "study-reading-lounge", h: 0.7 },
  { id: "bedroom-contemporary-white", h: 0.86, low: true },
  { id: "kitchen-powder-blue", h: 0.72 },
  { id: "family-dining-round-table", h: 0.9, low: true },
].map((room) => ({ ...room, photo: getPhoto(room.id) }));

// All the photographs side by side, as a multiple of the row's height. The
// stylesheet needs it to size the section.
const WIDTHS = ROOMS.reduce((sum, { h, photo }) => sum + (h * photo.width) / photo.height, 0);

/**
 * A walk past seven rooms. On large screens the section holds still and
 * scrolling down carries the row sideways, with each photograph sliding a
 * little inside its frame, like a view through a doorway. On phones, and
 * for readers who prefer less motion, it is a row to swipe or scroll.
 */
export function RoomWalk() {
  const pinned = useMediaQuery(PINNABLE);
  const sectionRef = useRef<HTMLElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const row = rowRef.current;
    if (!pinned || !section || !row) return;

    const frames = [...row.querySelectorAll<HTMLElement>(".walk-frame")];
    let distance = 0; // how far the row moves sideways
    let scrollable = 1; // over how much scrolling (the same, bar a scrollbar's width)
    let centres: number[] = [];
    let request = 0;

    const draw = () => {
      request = 0;
      const travelled = Math.min(Math.max(-section.getBoundingClientRect().top / scrollable, 0), 1) * distance;
      row.style.transform = `translate3d(${-travelled}px, 0, 0)`;
      frames.forEach((frame, i) => {
        const offset = (centres[i] - travelled) / window.innerWidth - 0.5; // 0 in the middle of the screen
        frame.style.setProperty("--drift", `${Math.min(Math.max(offset, -1), 1) * -5}%`);
      });
    };
    const schedule = () => { if (!request) request = requestAnimationFrame(draw); };
    const measure = () => {
      distance = Math.max(row.scrollWidth - document.documentElement.clientWidth, 0);
      scrollable = section.offsetHeight - window.innerHeight;
      const left = row.getBoundingClientRect().left;
      centres = frames.map((frame) => { const box = frame.getBoundingClientRect(); return box.left - left + box.width / 2; });
      schedule();
    };
    // Tabbing to a photograph that is off screen walks to it.
    const onFocus = (event: FocusEvent) => {
      const frame = (event.target as Element).querySelector<HTMLElement>(".walk-frame");
      const index = frame ? frames.indexOf(frame) : -1;
      if (!(event.target as Element).matches(":focus-visible")) return;
      const target = index < 0 ? distance : Math.min(Math.max(centres[index] - window.innerWidth / 2, 0), distance);
      window.scrollTo({ top: window.scrollY + section.getBoundingClientRect().top + (target / distance) * scrollable, behavior: "instant" });
    };

    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(row);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", schedule, { passive: true });
    row.addEventListener("focusin", onFocus);
    return () => {
      cancelAnimationFrame(request);
      resize.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", schedule);
      row.removeEventListener("focusin", onFocus);
      row.style.transform = "";
      frames.forEach((frame) => frame.style.removeProperty("--drift"));
    };
  }, [pinned]);

  return (
    <section ref={sectionRef} className="walk" style={{ "--count": ROOMS.length, "--widths": WIDTHS } as React.CSSProperties} aria-labelledby="walk-heading">
      <div className="walk-stage">
        <div ref={rowRef} className="walk-row">
          <div className="walk-intro">
            <h2 id="walk-heading" className="heading">Daylight, white marble and pale timber</h2>
            <p className="body-copy">Seven of the rooms we have fitted out. Select one to see it in the gallery.</p>
          </div>
          <ul className="walk-rooms">
            {ROOMS.map(({ photo, h, low }) => (
              <li key={photo.id} className={low ? "is-low" : undefined} style={{ "--h": h, "--ratio": photo.width / photo.height } as React.CSSProperties}>
                <Link href={`/projects#${photo.id}`} className="walk-link">
                  <div className="walk-frame"><Photo photo={photo} sizes="(min-width: 1024px) 50vw, 75vw" className="h-full w-full" /></div>
                  <span className="note">{photo.caption}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="walk-end">
            <Link href="/projects" className="button-outline">See all {GALLERY.length} photographs</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
