"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { GradientArrowLink } from "@/components/design-system/buttons";

const NAV = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "How We Work", href: "/#how-we-work" },
  { label: "Tools & Resources", href: "/#tools" },
] as const;

const NAV_ACTIVE_COLOR = "#001732";

function normalizePath(path: string | null) {
  if (!path) return "";
  if (path.length > 1 && path.endsWith("/")) return path.slice(0, -1);
  return path;
}

function isNavItemActive(href: string, pathname: string) {
  const current = normalizePath(pathname);
  const base = href.split("#")[0] || "/";
  const normalizedBase = normalizePath(base) || "/";
  if (normalizedBase === "/") return current === "/";
  return current === normalizedBase || current.startsWith(`${normalizedBase}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b border-ax-border bg-ax-surface/95 backdrop-blur-xl transition-shadow duration-300 ${
        scrolled
          ? "shadow-[0_10px_30px_-14px_rgba(15,29,51,0.3)]"
          : "shadow-[0_6px_20px_-12px_rgba(15,29,51,0.22)]"
      }`}
    >
      <div className="mx-4 flex items-center justify-between gap-4 py-1 sm:mx-8 lg:mx-18">
        <Link href="/" className="relative z-10 shrink-0">
          <Image
            src="/accutax-logo-dark.png"
            alt="AccuTax"
            width={152}
            height={44}
            className="h-12 w-auto md:h-14"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-7 xl:flex" aria-label="Main">
          {NAV.map((item) => {
            const active = isNavItemActive(item.href, pathname);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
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
          <GradientArrowLink href="/book-a-consultation" className="py-2.5 ps-5 text-sm md:text-sm">
            Book a Consultation
          </GradientArrowLink>
        </div>

        <button
          type="button"
          className="relative z-10 flex h-10 w-10 items-center justify-center rounded-lg border border-ax-border bg-ax-surface text-ax-navy xl:hidden"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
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
              const active = isNavItemActive(item.href, pathname);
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
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              );
            })}
            <GradientArrowLink href="/book-a-consultation" className="mt-2 w-full justify-center py-3 text-sm">
              Book a Consultation
            </GradientArrowLink>
          </nav>
        </div>
      ) : null}
    </header>
  );
}