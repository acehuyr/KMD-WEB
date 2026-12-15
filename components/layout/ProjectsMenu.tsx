"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Photo } from "@/components/ui/Photo";
import { GALLERY_CATEGORIES, categorySlug, getPhoto } from "@/content/projects";

// Warm timber-and-amber rooms, so the drifting strip reads as one set.
const STRIP = ["grand-formal-living", "oak-glass-wardrobe", "formal-lounge-timber-cladding", "curved-dressing-island"].map(getPhoto);

/**
 * The desktop nav's Projects item: a panel with the six photo groups and a
 * strip of rooms that drifts slowly, adapted from the reference site's
 * portfolio menu. The drift pauses on hover and focus and is still under
 * reduced motion. Escape, a click elsewhere or choosing a link closes it.
 */
export function ProjectsMenu() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); buttonRef.current?.focus(); }
    };
    const onPointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <div ref={rootRef}>
      <button ref={buttonRef} type="button" className="nav-link" aria-expanded={open} aria-controls="projects-menu" aria-current={pathname === "/projects" ? "page" : undefined} onClick={() => setOpen(!open)}>
        Projects
      </button>
      <div id="projects-menu" className="projects-menu" data-open={open || undefined}>
        <div className="wrapper projects-menu-inner">
          <ul className="projects-menu-links">
            <li><Link href="/projects" onClick={close}>All projects</Link></li>
            {GALLERY_CATEGORIES.map((category) => (
              <li key={category}><Link href={`/projects#${categorySlug(category)}`} onClick={close}>{category}</Link></li>
            ))}
          </ul>
          <div className="menu-strip">
            <div className="menu-track">
              {/* Two copies make the loop seamless; the second is hidden from assistive tech and the tab order. */}
              {[0, 1].map((copy) => STRIP.map((photo) => (
                <Link key={`${copy}-${photo.id}`} href={`/projects#${photo.id}`} onClick={close} className="menu-card" aria-hidden={copy === 1 || undefined} tabIndex={copy === 1 ? -1 : undefined}>
                  <Photo photo={photo} sizes="260px" className="aspect-[4/3] w-full" />
                  <span className="note">{photo.caption}</span>
                </Link>
              )))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
