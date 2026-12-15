"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { getPhoto } from "@/content/projects";
import { SplitWords } from "@/components/motion/SplitWords";

// The daylight family (white marble, pale timber, soft grey), so the whole
// board reads as one set. None of these appear elsewhere on the homepage.
// x, y and w are board units: 1px on desktop, smaller on phones (see CSS).
const BOARD_W = 2400;
const BOARD_H = 1500;
const ITEMS = [
  { id: "entrance-brass-screen", x: 960, y: 560, w: 520 },
  { id: "study-reading-lounge", x: 1060, y: 120, w: 300 },
  { id: "bedroom-serene-neutrals", x: 520, y: 300, w: 300 },
  { id: "living-room-media-wall", x: 80, y: 330, w: 330 },
  { id: "bathroom-sculpted-white", x: 1640, y: 250, w: 360 },
  { id: "arched-arrival-gallery", x: 2120, y: 520, w: 200 },
  { id: "dining-behind-glass", x: 650, y: 690, w: 260 },
  { id: "kitchen-powder-blue", x: 300, y: 760, w: 260 },
  { id: "bedroom-contemporary-white", x: 1600, y: 760, w: 420 },
  { id: "shower-steel-frame", x: 700, y: 1120, w: 260 },
  { id: "guest-bedroom-geometric", x: 1180, y: 1110, w: 320 },
  { id: "family-dining-round-table", x: 1880, y: 1160, w: 300 },
].map((item) => ({ ...item, photo: getPhoto(item.id) }));

/**
 * A board of rooms that glides as the mouse moves across it, adapted from
 * the reference site's homepage. Only a fine pointer with motion allowed
 * gets the gliding; touch screens and reduced motion get a plain area that
 * scrolls in both directions. Tabbing to a photograph brings it into view.
 */
export function PhotoBoard() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const viewport = viewportRef.current;
    const board = boardRef.current;
    const label = labelRef.current;
    if (!viewport || !board || !label) return;

    const glide = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!glide.matches) {
      // Start the scrollable board centred rather than at its top-left corner.
      viewport.scrollLeft = (viewport.scrollWidth - viewport.clientWidth) / 2;
      viewport.scrollTop = (viewport.scrollHeight - viewport.clientHeight) / 2;
      return;
    }

    viewport.dataset.glide = "";
    const range = () => ({ x: board.offsetWidth - viewport.clientWidth, y: board.offsetHeight - viewport.clientHeight });
    let { x: tx, y: ty } = range();
    tx /= 2; ty /= 2;
    let x = tx, y = ty, lx = 0, ly = 0, ltx = 0, lty = 0, frame = 0;

    const tick = () => {
      x += (tx - x) * 0.07;
      y += (ty - y) * 0.07;
      lx += (ltx - lx) * 0.25;
      ly += (lty - ly) * 0.25;
      board.style.transform = `translate3d(${-x}px, ${-y}px, 0)`;
      label.style.transform = `translate3d(${lx}px, ${ly}px, 0)`;
      const moving = Math.abs(tx - x) > 0.3 || Math.abs(ty - y) > 0.3 || Math.abs(ltx - lx) > 0.3 || Math.abs(lty - ly) > 0.3;
      frame = moving ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => { if (!frame) frame = requestAnimationFrame(tick); };

    const onMove = (event: PointerEvent) => {
      const rect = viewport.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;
      const r = range();
      tx = Math.min(Math.max(px, 0), 1) * r.x;
      ty = Math.min(Math.max(py, 0), 1) * r.y;
      ltx = event.clientX - rect.left;
      lty = event.clientY - rect.top;
      label.textContent = (event.target as Element).closest("a") ? "View in the gallery" : "Move to look around";
      label.dataset.visible = "";
      wake();
    };
    const onLeave = () => { delete label.dataset.visible; };
    const onFocus = (event: FocusEvent) => {
      const item = (event.target as Element).closest<HTMLElement>(".board-item");
      if (!item) return;
      const r = range();
      tx = Math.min(Math.max(item.offsetLeft + item.offsetWidth / 2 - viewport.clientWidth / 2, 0), r.x);
      ty = Math.min(Math.max(item.offsetTop + item.offsetHeight / 2 - viewport.clientHeight / 2, 0), r.y);
      wake();
    };

    tick();
    viewport.addEventListener("pointermove", onMove);
    viewport.addEventListener("pointerleave", onLeave);
    viewport.addEventListener("focusin", onFocus);
    return () => {
      cancelAnimationFrame(frame);
      viewport.removeEventListener("pointermove", onMove);
      viewport.removeEventListener("pointerleave", onLeave);
      viewport.removeEventListener("focusin", onFocus);
      delete viewport.dataset.glide;
      board.style.transform = "";
    };
  }, []);

  return (
    <section className="section border-t border-rule" aria-labelledby="board-heading">
      <div className="wrapper section-head">
        <h2 id="board-heading" className="heading" data-reveal="words"><SplitWords text="These rooms show how we work with daylight, white marble and pale timber." /></h2>
        <p className="body-copy" data-reveal="fade">Move across the board with your mouse or finger to look around, and select a photograph to see it in the projects gallery.</p>
      </div>
      <div ref={viewportRef} className="board-viewport">
        <div ref={boardRef} className="board" style={{ "--board-w": BOARD_W, "--board-h": BOARD_H } as React.CSSProperties}>
          {ITEMS.map(({ photo, x, y, w }) => (
            <figure key={photo.id} className="board-item" style={{ "--x": x, "--y": y, "--w": w } as React.CSSProperties}>
              <Link href={`/projects#${photo.id}`} className="board-link" aria-label={`${photo.caption}, in the projects gallery`}>
                <Photo photo={photo} natural sizes={`${Math.round(w * 1.2)}px`} className="w-full" />
              </Link>
              <figcaption className="note board-caption">{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
        <span ref={labelRef} className="board-label" aria-hidden="true" />
      </div>
    </section>
  );
}
