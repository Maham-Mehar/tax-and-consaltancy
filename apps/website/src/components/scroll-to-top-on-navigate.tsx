"use client";

import { SITE_HEADER_COPY } from "@/features/home/data/homepage-content";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/** Set before `router.push("/#…")` from another page so we do not flash home top first. */
export const skipNextScrollToTop = { current: false };

function isHomeSectionHash(hash: string) {
  if (!hash) return false;
  return SITE_HEADER_COPY.nav.some((item) => {
    const i = item.href.indexOf("#");
    return i !== -1 && item.href.slice(i) === hash;
  });
}

/** Snap to top on client route changes (no smooth scroll up from prior page position). */
export function ScrollToTopOnNavigate() {
  const pathname = usePathname();
  const isFirstPath = useRef(true);

  useEffect(() => {
    if (isFirstPath.current) {
      isFirstPath.current = false;
      return;
    }
    const id = requestAnimationFrame(() => {
      if (skipNextScrollToTop.current) {
        skipNextScrollToTop.current = false;
        return;
      }
      if (pathname === "/" && isHomeSectionHash(window.location.hash)) return;
      window.scrollTo(0, 0);
    });
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return null;
}