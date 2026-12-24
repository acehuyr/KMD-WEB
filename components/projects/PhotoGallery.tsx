"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { flushSync } from "react-dom";
import Image from "next/image";
import { Photo } from "@/components/ui/Photo";
import { GALLERY, GALLERY_CATEGORIES, categorySlug, type GalleryCategory } from "@/content/projects";
import { cx } from "@/lib/cx";
import { SplitWords } from "@/components/motion/SplitWords";

// Every photograph sits in the same 4:3 frame, three to a row. A group
// that doesn't divide by three ends on rows of two wider frames rather
// than one lone photograph. GALLERY's order sets which photos share a row.
function rowSizes(count: number): number[] {
  if (count < 3) return [count];
  const rest = count % 3;
  const threes = Math.floor(count / 3) - (rest === 1 ? 1 : 0);
  return [...Array<number>(threes).fill(3), ...(rest === 1 ? [2, 2] : rest === 2 ? [2] : [])];
}

// Bedrooms holds two warm and four cool photographs: pairs keep every row
// in one tone. Ignored if it stops matching the group's size.
const ROW_OVERRIDES: Partial<Record<GalleryCategory, number[]>> = { Bedrooms: [2, 2, 2] };

const SPAN: Record<number, string> = { 1: "lg:col-span-6", 2: "lg:col-span-3", 3: "lg:col-span-2" };
const SIZES: Record<number, string> = {
  1: "(min-width: 768px) 94vw, calc(100vw - 48px)",
  2: "(min-width: 1024px) 47vw, (min-width: 768px) 47vw, calc(100vw - 48px)",
  3: "(min-width: 1024px) 31vw, (min-width: 768px) 47vw, calc(100vw - 48px)",
};

function rowsFor(category: GalleryCategory, count: number): number[] {
  const override = ROW_OVERRIDES[category];
  return override && override.reduce((sum, n) => sum + n, 0) === count ? override : rowSizes(count);
}

const slug = categorySlug;

// Keep each photograph's position in GALLERY, so the viewer runs straight
// through every category.
const GROUPS = GALLERY_CATEGORIES.map((category) => {
  const photos = GALLERY.map((photo, index) => ({ photo, index })).filter(({ photo }) => photo.category === category);
  const perRow = rowsFor(category, photos.length).flatMap((size) => Array<number>(size).fill(size));
  return { category, photos: photos.map((item, i) => ({ ...item, perRow: perRow[i] })) };
});

export function PhotoGallery() {
  const [active, setActive] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const photo = active === null ? null : GALLERY[active];
  const isOpen = active !== null;

  useEffect(() => {
    if (!isOpen) return;
    const element = dialog.current;
    const previousOverflow = document.body.style.overflow;
    element?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      element?.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  // The thumbnail grows into the viewer, so it is clear which photograph
  // opened. Browsers without view transitions, and readers who prefer less
  // motion, get the viewer straight away. The thumbnail's own file sits
  // behind the large one until that has loaded.
  const [preview, setPreview] = useState("");
  const open = (index: number, button: HTMLButtonElement) => {
    const thumb = button.querySelector("img");
    const show = () => flushSync(() => { setPreview(thumb?.currentSrc ?? ""); setActive(index); });
    if (!thumb || !document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return show();
    thumb.style.viewTransitionName = "viewer-photo";
    document.startViewTransition(() => { thumb.style.viewTransitionName = ""; show(); });
  };

  const step = (direction: number) => {
    setPreview("");
    setActive((current) => current === null ? null : (current + direction + GALLERY.length) % GALLERY.length);
  };

  return (
    <>
      <div className="gallery-intro">
        <p className="note">{GALLERY.length} photographs in {GROUPS.length} groups. Select a photograph to see it larger.</p>
        <nav aria-label="Gallery groups" className="gallery-index">
          {GROUPS.map(({ category }) => <a key={category} href={`#${slug(category)}`}>{category}</a>)}
        </nav>
      </div>
      {GROUPS.map(({ category, photos }) => (
        <section key={category} id={slug(category)} className="gallery-group" aria-labelledby={`${slug(category)}-heading`}>
          <header className="gallery-group-header">
            <h2 id={`${slug(category)}-heading`} className="heading" data-reveal="words"><SplitWords text={category} /></h2>
            <p className="note">{photos.length} photographs</p>
          </header>
          <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-6">
            {photos.map(({ photo, index, perRow }, i) => (
              <figure
                id={photo.id}
                key={photo.id}
                // On tablets (two columns) an odd last photograph takes the full row.
                className={cx("gallery-figure", SPAN[perRow], i === photos.length - 1 && photos.length % 2 === 1 && "md:col-span-2")}
              >
                <button type="button" className="gallery-open" onClick={(event) => open(index, event.currentTarget)} aria-label={`View larger: ${photo.caption}`} aria-haspopup="dialog">
                  <Photo photo={photo} sizes={SIZES[perRow]} eager={index === 0} className="aspect-[4/3] w-full" />
                </button>
                <figcaption className="gallery-caption">{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      ))}
      <dialog ref={dialog} className="photo-dialog band-dark" data-lenis-prevent aria-labelledby="photo-dialog-title" onClose={() => setActive(null)}
        // Any click that isn't on the photograph itself or a button closes the viewer.
        onClick={(event) => { if (!(event.target as Element).closest("img, button")) dialog.current?.close(); }}
        onKeyDown={(event) => { if (event.key === "ArrowRight") { event.preventDefault(); step(1); } if (event.key === "ArrowLeft") { event.preventDefault(); step(-1); } }}>
        {photo && <div className="photo-dialog-layout">
          <div className="photo-dialog-header">
            <p className="note">{photo.category}</p>
            <button type="button" className="dialog-button" onClick={() => dialog.current?.close()}>Close</button>
          </div>
          {/* Sized to the photograph itself, so the space around it counts as "outside". */}
          <div className="photo-dialog-image" key={photo.id} style={{ "--ratio": photo.width / photo.height } as CSSProperties}><Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes="95vw" quality={90} loading="eager" style={preview ? { backgroundImage: `url("${preview}")` } : undefined} /></div>
          <div className="photo-dialog-footer">
            <div aria-live="polite" aria-atomic="true">
              <h2 id="photo-dialog-title" className="subheading">{photo.caption}</h2>
              <p className="note">Photograph {(active ?? 0) + 1} of {GALLERY.length}</p>
            </div>
            <div className="photo-dialog-controls">
              <button type="button" className="dialog-button" onClick={() => step(-1)}>Previous</button>
              <button type="button" className="dialog-button" onClick={() => step(1)}>Next</button>
            </div>
          </div>
        </div>}
      </dialog>
    </>
  );
}
