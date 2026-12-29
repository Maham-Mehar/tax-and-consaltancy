import Link from "next/link";
import type { ReactNode } from "react";

const base =
  "inline-flex items-center justify-center rounded-lg px-6 py-3 text-sm font-semibold tracking-wide transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

export function PrimaryButton({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`${base} bg-[linear-gradient(90deg,#01c2fd_0%,#0088fc_50%,#0136e9_100%)] text-white hover:brightness-110 focus-visible:outline-ax-accent ${className}`}
    >
      {children}
    </Link>
  );
}

export function SecondaryButton({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`${base} border border-ax-border bg-ax-surface text-ax-navy shadow-sm hover:border-ax-accent/35 hover:bg-ax-surface-elevated focus-visible:outline-ax-accent-soft ${className}`}
    >
      {children}
    </Link>
  );
}

const secondaryArrowLinkBase =
  "group inline-flex items-center gap-2.5 text-sm font-semibold text-[#0088fc] transition-[color,gap] duration-200 group-hover:gap-3 group-hover:text-[#0136e9]";

const secondaryArrowLinkBordered =
  "rounded-lg border border-[#0088fc]/55 bg-white py-2.5 pe-2 ps-5 shadow-sm transition-[color,gap,border-color,background-color,box-shadow] duration-200 hover:border-[#0136e9] hover:bg-[#f8fbfe] hover:text-[#0136e9] hover:shadow-[0_8px_24px_-12px_rgba(0,136,252,0.32)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0088fc] focus-visible:ring-offset-2";

function ArrowLinkIconBox() {
  return (
    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[5px] bg-[#0088fc] text-white transition duration-200 group-hover:rotate-45 group-hover:bg-[#0136e9] group-hover:brightness-110">
      <svg
        viewBox="0 0 16 16"
        className="h-[1.0625rem] w-[1.0625rem] scale-110"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.5}
        aria-hidden
      >
        <path d="M5 11 11 5M6 5h5v5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

/** Text + blue arrow chip — use inside a parent `group` link (e.g. portal cards). */
export function SecondaryArrowAffordance({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span className={`${secondaryArrowLinkBase} ${className}`.trim()}>
      {children}
      <ArrowLinkIconBox />
    </span>
  );
}

const gradientArrowLinkBase =
  "group relative inline-flex items-center gap-3 rounded-lg py-2.5 pe-2 ps-6 text-[0.9rem] font-semibold text-white transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0088fc] md:text-[0.95rem]";

function GradientArrowIconBox() {
  return (
    <span className="relative inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-white text-[#0136e9] transition group-hover:rotate-45">
      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2.4} aria-hidden>
        <path d="M5 11 11 5M6 5h5v5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

/** Gradient pill + white arrow chip — for forms. */
export function GradientArrowButton({
  children,
  className = "",
  disabled,
  type = "submit",
}: {
  children: ReactNode;
  className?: string;
  disabled?: boolean;
  type?: "submit" | "button";
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`${gradientArrowLinkBase} disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:brightness-100 ${className}`.trim()}
    >
      <span className="absolute inset-0 rounded-lg bg-[linear-gradient(90deg,#01c2fd_0%,#0088fc_50%,#0136e9_100%)]" />
      <span className="relative">{children}</span>
      <GradientArrowIconBox />
    </button>
  );
}

/** Gradient pill + white arrow chip (Explore Portals style). */
export function GradientArrowLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link href={href} className={`${gradientArrowLinkBase} ${className}`.trim()}>
      <span className="absolute inset-0 rounded-lg bg-[linear-gradient(90deg,#01c2fd_0%,#0088fc_50%,#0136e9_100%)]" />
      <span className="relative">{children}</span>
      <GradientArrowIconBox />
    </Link>
  );
}

const outlineArrowLinkBase =
  "group inline-flex w-fit items-center gap-3 rounded-md border-2 border-white bg-transparent py-2.5 pe-3.5 ps-6 text-sm font-bold text-white transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 sm:py-3 sm:pe-4 sm:ps-7 sm:text-[0.9375rem]";

function OutlineArrowIconBox() {
  return (
    <span className="relative inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-white text-[#001A41] transition group-hover:rotate-45">
      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2.4} aria-hidden>
        <path d="M5 11 11 5M6 5h5v5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

/** White outline CTA + rotating arrow chip (dark sections / services banner). */
export function OutlineArrowLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link href={href} className={`${outlineArrowLinkBase} ${className}`.trim()}>
      <span className="relative">{children}</span>
      <OutlineArrowIconBox />
    </Link>
  );
}

/** Bordered secondary CTA — portal-card arrow style as a standalone link. */
export function SecondaryArrowLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link href={href} className={`${secondaryArrowLinkBase} ${secondaryArrowLinkBordered} ${className}`.trim()}>
      {children}
      <ArrowLinkIconBox />
    </Link>
  );
}