import Image from "next/image";
import Link from "next/link";
import { FOOTER_COPY } from "./data/homepage-content";

const QUICK_HREF: Record<(typeof FOOTER_COPY.quickLinks)[number], string> = {
  About: "/#about",
  Services: "/#services",
  "How We Work": "/#how-we-work",
  "Tools & Resources": "/#tools",
  Contact: "/#contact",
};

export function SiteFooter() {
  return (
    <footer className="border-t border-ax-border bg-ax-surface">
      <div className="ax-container grid gap-12 py-16 lg:grid-cols-3 lg:py-20">
        <div>
          <Image
            src="/accutax-logo.png"
            alt="Accutax"
            width={140}
            height={40}
            className="h-9 w-auto"
          />
          <p className="mt-5 text-sm leading-relaxed text-ax-text-muted">
            {FOOTER_COPY.brandDescription}
          </p>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-ax-text">
            Quick links
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            {FOOTER_COPY.quickLinks.map((label) => (
              <li key={label}>
                <Link
                  href={QUICK_HREF[label]}
                  className="text-ax-text-muted hover:text-ax-accent-soft"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-ax-text">
            Contact
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-ax-text-muted">
            <li>{FOOTER_COPY.phone}</li>
            <li>{FOOTER_COPY.email}</li>
            <li>{FOOTER_COPY.address}</li>
          </ul>
          <ul className="mt-6 flex flex-wrap gap-4 text-sm text-ax-text-muted">
            {FOOTER_COPY.policyLinks.map((label) => (
              <li key={label}>{label}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-ax-border py-6 text-center text-xs text-ax-text-muted">
        {FOOTER_COPY.copyright}
      </div>
    </footer>
  );
}