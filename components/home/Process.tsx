"use client";

import { useEffect, useRef, useState } from "react";
import { PROCESS } from "@/content/process";
import { cx } from "@/lib/cx";
import { PINNABLE, useMediaQuery } from "@/lib/use-media-query";
import { RoomDrawing } from "./RoomDrawing";

const LAST = PROCESS.length - 1;

/**
 * The six stages beside a room that gets built as the reader scrolls.
 * - Large screens: the section holds still, a dot moves down the list, and
 *   the current stage opens. Each title is a button that goes to its stage.
 * - Small screens: the drawing stays at the top while the stages pass it.
 * - Reduced motion or no scripts: every stage is open, the room finished.
 */
export function Process() {
  const pinned = useMediaQuery(PINNABLE);
  const moving = useMediaQuery("(prefers-reduced-motion: no-preference)");
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const [scrolled, setScrolled] = useState(0);
  const stage = moving ? scrolled : LAST;

  useEffect(() => {
    const section = sectionRef.current;
    const list = listRef.current;
    if (!moving || !section || !list) return;
    let request = 0;
    const read = () => {
      request = 0;
      if (pinned) {
        const box = section.getBoundingClientRect();
        const progress = -box.top / (box.height - window.innerHeight);
        setScrolled(Math.min(Math.max(Math.floor(progress * PROCESS.length), 0), LAST));
      } else {
        // The last stage whose title has come up past three quarters of the screen.
        const passed = [...list.children].filter((item) => item.getBoundingClientRect().top < window.innerHeight * 0.75).length;
        setScrolled(Math.max(passed - 1, 0));
      }
    };
    const schedule = () => { if (!request) request = requestAnimationFrame(read); };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(request);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pinned, moving]);

  const goTo = (index: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const box = section.getBoundingClientRect();
    const target = ((index + 0.5) / PROCESS.length) * (box.height - window.innerHeight);
    window.scrollTo({ top: window.scrollY + box.top + target, behavior: "instant" });
  };

  return (
    <section ref={sectionRef} id="process" className="process" aria-labelledby="process-heading">
      <div className="process-stage wrapper">
        <h2 id="process-heading" className="heading">From the first brief to handover, you deal with one team.</h2>
        <div className="process-room"><RoomDrawing stage={stage} /></div>
        <ol ref={listRef} className="process-steps" style={{ "--active": stage } as React.CSSProperties}>
          {PROCESS.map((item, index) => (
            <li key={item.title} className={cx(index === stage && "is-active")} aria-current={pinned && index === stage ? "step" : undefined}>
              <h3 className="subheading">
                {pinned ? <button type="button" onClick={() => goTo(index)}>{item.title}</button> : item.title}
              </h3>
              <div className="process-text"><p className="body-copy">{item.description}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
