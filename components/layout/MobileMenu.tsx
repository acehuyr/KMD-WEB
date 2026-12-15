"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { NAV_LINKS } from "@/lib/nav-links";
import { SITE_CONTACT } from "@/content/contact";
import { BrandMark } from "./Logo";

export function MobileMenu({ id, isOpen, onClose }: { id: string; isOpen: boolean; onClose: () => void }) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  // Focus the close button on open, keep Tab inside the menu, and let
  // Escape close it. The toggle in Header returns focus on close.
  useEffect(() => {
    if (!isOpen) return;
    closeButtonRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "Tab") {
        const focusable = dialogRef.current?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div ref={dialogRef} id={id} role="dialog" aria-modal="true" aria-label="Site menu" data-lenis-prevent className="mobile-menu lg:hidden">
      <div className="wrapper flex h-[76px] items-center justify-between">
        <BrandMark tone="light" />
        <button ref={closeButtonRef} type="button" onClick={onClose} className="inline-flex h-11 w-11 items-center justify-center" aria-label="Close menu">
          <X aria-hidden="true" className="h-6 w-6" />
        </button>
      </div>
      <nav aria-label="Mobile" className="wrapper flex flex-1 flex-col justify-center py-8">
        {NAV_LINKS.map((link) => (
          <Link key={link.href} href={link.href} onClick={onClose} className="mobile-menu-link">{link.label}</Link>
        ))}
      </nav>
      <div className="wrapper band-dark flex flex-col gap-5 pb-10 pt-4">
        <Link href="/contact" onClick={onClose} className="button">Start a project</Link>
        <a href={`tel:${SITE_CONTACT.phoneTel}`} className="text-link w-fit">Call {SITE_CONTACT.phoneDisplay}</a>
      </div>
    </div>
  );
}
