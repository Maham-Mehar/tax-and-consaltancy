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
      className={`${base} bg-[linear-gradient(90deg,#01c2fd_0%,#0088fc_50%,#0136e9_100%)] text-white shadow-[0_6px_18px_-6px_rgba(0,136,252,0.6)] hover:brightness-110 focus-visible:outline-ax-accent ${className}`}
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