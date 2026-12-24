"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { NAV_LINKS } from "@/lib/nav-links";
import { RouteProgress } from "@/components/motion/RouteProgress";
import { Logo } from "./Logo";
import { NavLink } from "./NavLink";
import { MobileMenu } from "./MobileMenu";
import { ProjectsMenu } from "./ProjectsMenu";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeMenu = useCallback(() => {
    setIsMenuOpen(false);
    menuButton.current?.focus();
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onResize = () => { if (window.innerWidth >= 1024) closeMenu(); };
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("resize", onResize);
    };
  }, [isMenuOpen, closeMenu]);

  return (
    <header className="site-header">
      <div className="wrapper header-inner">
        <Logo />
        <nav aria-label="Primary" className="hidden items-center gap-10 lg:flex">
          {NAV_LINKS.map((link) => link.href === "/projects" ? <ProjectsMenu key={link.href} /> : <NavLink key={link.href} href={link.href}>{link.label}</NavLink>)}
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/contact" className="button hidden sm:inline-flex">Contact us</Link>
          <button ref={menuButton} type="button" onClick={() => setIsMenuOpen(true)} className="inline-flex h-11 w-11 items-center justify-center lg:hidden" aria-label="Open menu" aria-haspopup="dialog" aria-expanded={isMenuOpen} aria-controls="mobile-menu">
            <Menu size={24} strokeWidth={1.25} />
          </button>
        </div>
      </div>
      <RouteProgress />
      <MobileMenu id="mobile-menu" isOpen={isMenuOpen} onClose={closeMenu} />
    </header>
  );
}
