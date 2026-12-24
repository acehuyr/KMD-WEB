"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

/**
 * A bronze line along the bottom of the header while another page is being
 * fetched. Most pages are ready before they are asked for, so it waits a
 * moment (in CSS) and is normally only seen on a slow connection.
 */
export function RouteProgress() {
  const pathname = usePathname();
  const [leaving, setLeaving] = useState<string | null>(null);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element).closest?.("a");
      if (!link || link.target === "_blank" || link.hasAttribute("download")) return;
      if (link.origin !== window.location.origin || link.pathname === window.location.pathname) return;
      setLeaving(window.location.pathname);
    };
    // Capture, because next/link cancels the click to handle it itself.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  // Once the address has changed the new page is in place.
  return leaving === pathname ? <span className="route-progress" aria-hidden="true" /> : null;
}
