"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore, type MouseEvent } from "react";
import { skipNextScrollToTop } from "@/components/scroll-to-top-on-navigate";
import { GradientArrowLink } from "@/components/design-system/buttons";
import { HERO_COPY, SITE_HEADER_COPY } from "./data/homepage-content";

const NAV = SITE_HEADER_COPY.nav;

const NAV_ACTIVE_COLOR = "#001732";

function normalizePath(path: string | null) {
  if (!path) return "";
  if (path.length > 1 && path.endsWith("/")) return path.slice(0, -1);
  return path;
}

function isKnownHomeSectionHash(hash: string) {
  if (!hash) return false;
  return NAV.some((item) => {
    const i = item.href.indexOf("#");
    return i !== -1 && item.href.slice(i) === hash;
  });
}

function isNavItemActive(href: string, pathname: string, locationHash: string) {
  const current = normalizePath(pathname);
  const hashIndex = href.indexOf("#");

  if (hashIndex !== -1) {
    const base = normalizePath(href.slice(0, hashIndex) || "/") || "/";
    const targetHash = href.slice(hashIndex);
    if (current !== base) return false;
    return locationHash === targetHash;
  }

  const normalizedBase = normalizePath(href) || "/";
  if (normalizedBase === "/") {
    if (current !== "/") return false;
    return !isKnownHomeSectionHash(locationHash);
  }
  return current === normalizedBase || current.startsWith(`${normalizedBase}/`);
}

function subscribeToLocationHash(onStoreChange: () => void) {
  window.addEventListener("hashchange", onStoreChange);
  window.addEventListener("popstate", onStoreChange);
  return () => {
    window.removeEventListener("hashchange", onStoreChange);
    window.removeEventListener("popstate", onStoreChange);
  };
}

function readLocationHash() {
  return window.location.hash;
}

function scrollToSectionId(sectionId: string) {
  document.getElementById(sectionId)?.scrollIntoView({ behavior: "auto", block: "start" });
}

export function SiteHeader() {
  const router = useRouter();
  const pathname = usePathname();
  const pendingPageNavigationRef = useRef(false);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const syncedHash = useSyncExternalStore(subscribeToLocationHash, readLocationHash, () => "");
  const [hashOverride, setHashOverride] = useState<string | null>(null);
  const locationHash = hashOverride !== null ? hashOverride : syncedHash;

  useEffect(() => {
    pendingPageNavigationRef.current = false;
    setHashOverride(null);
  }, [pathname]);

  useEffect(() => {
    if (pendingPageNavigationRef.current) return;
    if (normalizePath(pathname) !== "/") return;
    const hash = window.location.hash;
    if (!isKnownHomeSectionHash(hash)) return;
    scrollToSectionId(hash.slice(1));
  }, [pathname, syncedHash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    const current = normalizePath(pathname);
    const hashIndex = href.indexOf("#");

    if (hashIndex === -1) {
      const targetPath = normalizePath(href) || "/";

      if (targetPath !== "/") {
        if (current === "/" && window.location.hash) {
          event.preventDefault();
          pendingPageNavigationRef.current = true;
          router.push(href);
        }
        return;
      }

      setHashOverride("");
      if (current !== "/") return;
      if (window.location.hash) {
        event.preventDefault();
        window.history.replaceState(null, "", "/");
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    const base = normalizePath(href.slice(0, hashIndex) || "/") || "/";
    const sectionId = href.slice(hashIndex + 1);
    const targetHash = href.slice(hashIndex);

    if (current !== base) {
      event.preventDefault();
      skipNextScrollToTop.current = true;
      setHashOverride(targetHash);
      router.push(href);
      return;
    }

    setHashOverride(targetHash);
    event.preventDefault();
    const nextUrl = `${base}${targetHash}`;
    if (`${window.location.pathname}${window.location.hash}` !== nextUrl) {
      window.history.replaceState(null, "", nextUrl);
    }
    scrollToSectionId(sectionId);
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b border-ax-border bg-ax-surface/95 backdrop-blur-xl transition-shadow duration-300 ${
        scrolled
          ? "shadow-[0_10px_30px_-14px_rgba(15,29,51,0.3)]"
          : "shadow-[0_6px_20px_-12px_rgba(15,29,51,0.22)]"
      }`}
    >
      <div className="mx-4 flex items-center justify-between gap-4 py-1 sm:mx-8 lg:mx-18">
        <Link href="/" className="relative z-10 shrink-0" onClick={(e) => handleNavClick(e, "/")}>
          <Image
            src="/accutax-logo-dark.png"
            alt={SITE_HEADER_COPY.logoAlt}
            width={152}
            height={44}
            className="h-12 w-auto md:h-14"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-7 xl:flex" aria-label="Main">
          {NAV.map((item) => {
            const active = isNavItemActive(item.href, pathname, locationHash);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                onClick={(e) => handleNavClick(e, item.href)}
                className={
                  active
                    ? "border-b-2 border-[#001732] pb-0.5 text-sm font-semibold text-ax-brand-deep hover:text-ax-brand-deep"
                    : "text-sm font-medium text-ax-text-muted transition hover:text-ax-accent"
                }
                style={active ? { color: NAV_ACTIVE_COLOR } : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden xl:block">
          <GradientArrowLink href={SITE_HEADER_COPY.consultationHref} className="py-2.5 ps-5 text-sm md:text-sm">
            {HERO_COPY.primaryCta}
          </GradientArrowLink>
        </div>

        <button
          type="button"
          className="relative z-10 flex h-10 w-10 items-center justify-center rounded-lg border border-ax-border bg-ax-surface text-ax-navy xl:hidden"
          aria-expanded={open}
          aria-label={open ? SITE_HEADER_COPY.menuCloseAriaLabel : SITE_HEADER_COPY.menuOpenAriaLabel}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          {open ? "✕" : "☰"}
        </button>
      </div>

      {open ? (
        <div className="border-t border-ax-border bg-ax-surface px-5 py-6 xl:hidden">
          <nav className="flex flex-col gap-4" aria-label="Mobile">
            {NAV.map((item) => {
              const active = isNavItemActive(item.href, pathname, locationHash);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={
                    active
                      ? "text-base font-semibold text-ax-brand-deep"
                      : "text-base font-medium text-ax-navy"
                  }
                  style={active ? { color: NAV_ACTIVE_COLOR } : undefined}
                  onClick={(e) => {
                    handleNavClick(e, item.href);
                    setOpen(false);
                  }}
                >
                  {item.label}
                </Link>
              );
            })}
            <GradientArrowLink
              href={SITE_HEADER_COPY.consultationHref}
              className="mt-2 w-full justify-center py-3 text-sm"
            >
              {HERO_COPY.primaryCta}
            </GradientArrowLink>
          </nav>
        </div>
      ) : null}
    </header>
  );
}