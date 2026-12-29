import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { FaPhoneAlt } from "react-icons/fa";
import { FOOTER_COPY, FOOTER_SOCIAL } from "./data/homepage-content";
import { FooterCopyrightBar } from "./footer-copyright-bar";
import { FooterNewsletter } from "./footer-newsletter";

const PAGE_GUTTER = "mx-4 sm:mx-8 lg:mx-18";

const QUICK_HREF: Record<(typeof FOOTER_COPY.quickLinks)[number], string> = {
  About: "/about",
  Services: "/services",
  "How We Work": "/#how-we-work",
  "Tools & Resources": "/#tools",
  "Book a Consultation": "/book-a-consultation",
};

function SectionHeading({ children }: { children: string }) {
  return (
    <div>
      <h2 className="font-display text-base font-bold text-ax-navy">{children}</h2>
      <span
        className="mt-2 block h-0.5 w-9 rounded-full bg-[linear-gradient(90deg,#01c2fd_0%,#0088fc_100%)]"
        aria-hidden
      />
    </div>
  );
}

function SocialIcon({ id }: { id: (typeof FOOTER_SOCIAL)[number]["id"] }) {
  const cls = "h-[1.5rem] w-[1.5rem] shrink-0";
  switch (id) {
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="currentColor" aria-hidden>
          <path d="M6.5 8.5h3v11h-3v-11Zm1.5-4.5a1.75 1.75 0 1 1 0 3.5 1.75 1.75 0 0 1 0-3.5ZM10 8.5h2.9v1.5h.04c.4-.75 1.4-1.55 2.88-1.55 3.08 0 3.65 2.03 3.65 4.67V19.5h-3v-5.35c0-1.27-.02-2.9-1.77-2.9-1.77 0-2.04 1.38-2.04 2.81v5.44h-3V8.5Z" />
        </svg>
      );
    case "x":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="currentColor" aria-hidden>
          <path d="M16.3 5h3l-6.9 7.9L20.5 19h-5.6l-4.4-5.1L5.8 19H2.8l7.4-8.5L3.5 5h5.7l4 4.6L16.3 5Zm-1 12.2h1.7L8.1 6.7H6.3l9 10.5Z" />
        </svg>
      );
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="currentColor" aria-hidden>
          <path d="M14 8.5h2.5V5.7c-.4 0-1.5-.1-3-.1-3 0-5 1.8-5 5.1V12H6v3h2.5v7.5H12V15h2.8l.5-3H12v-2.2c0-.9.3-1.3 1.2-1.3Z" />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="currentColor" aria-hidden>
          <path d="M10 15.5v-7l6 3.5-6 3.5ZM21.6 7.2c-.2-.9-.9-1.6-1.8-1.8C17.8 5 12 5 12 5s-5.8 0-7.8.4c-.9.2-1.6.9-1.8 1.8C2 9.2 2 12 2 12s0 2.8.4 4.8c.2.9.9 1.6 1.8 1.8 2 .4 7.8.4 7.8.4s5.8 0 7.8-.4c.9-.2 1.6-.9 1.8-1.8.4-2 .4-4.8.4-4.8s0-2.8-.4-4.8Z" />
        </svg>
      );
    default:
      return null;
  }
}

function ContactIcon({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex shrink-0 items-center justify-center text-ax-navy" aria-hidden>
      {children}
    </span>
  );
}

const CONTACT_ICON_CLS = "h-[1.4rem] w-[1.4rem]";
const PHONE_ICON_CLS = "h-[0.95rem] w-[0.95rem] shrink-0";

export function SiteFooter() {
  return (
    <footer className="relative overflow-x-hidden bg-[#f2f8fc]">
      <div className="relative z-10 pb-6 pt-14 sm:pt-16 lg:pb-8 lg:pt-[3.25rem]">
        <div className={PAGE_GUTTER}>
          <div className="grid items-start gap-y-10 gap-x-8 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.24fr)_minmax(0,0.78fr)_minmax(0,0.7fr)_minmax(0,1.22fr)] lg:gap-x-6 xl:gap-x-8">
            <div className="sm:col-span-2 lg:col-span-1">
              <Link href="/" className="-mt-3 inline-block sm:-mt-4 lg:-mt-5">
                <span className="block h-14 overflow-hidden sm:h-16">
                  <Image
                    src="/accutax-logo-dark.png"
                    alt="AccuTax"
                    width={220}
                    height={88}
                    className="h-[4.35rem] w-auto max-w-none sm:h-[4.85rem]"
                    priority={false}
                  />
                </span>
              </Link>
              <p className="mt-4 max-w-[19rem] text-sm font-medium leading-[1.65] text-ax-navy/85 lg:max-w-none">
                {FOOTER_COPY.brandDescription}
              </p>
              <hr className="mt-5 border-0 border-t border-[#d3e8f2]" />
              <ul className="mt-4 flex gap-2.5">
                {FOOTER_SOCIAL.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#e6f0f7] bg-[#eef5fa] text-ax-navy/75 shadow-[0_4px_12px_-8px_rgba(12,45,90,0.22)] transition hover:-translate-y-px hover:border-[#cfe6f5] hover:text-ax-navy"
                      aria-label={item.label}
                    >
                      <SocialIcon id={item.id} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="self-start">
              <div className="h-fit w-full lg:border-x lg:border-[#d9e9f2] lg:px-5 xl:px-6">
                <SectionHeading>Quick Links</SectionHeading>
                <nav className="mt-4 flex flex-col gap-0" aria-label="Footer">
                  {FOOTER_COPY.quickLinks.map((label) => (
                    <Link
                      key={label}
                      href={QUICK_HREF[label]}
                      className="group flex items-center justify-between gap-2 py-1.3 text-sm font-medium text-ax-navy/85 transition hover:text-ax-navy"
                    >
                      <span>{label}</span>
                      <span
                        className="text-ax-navy/35 transition group-hover:translate-x-0.5 group-hover:text-ax-navy"
                        aria-hidden
                      >
                        <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth={2.2}>
                          <path d="M6 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    </Link>
                  ))}
                </nav>
              </div>
            </div>

            <div className="lg:border-l lg:border-[#d9e9f2] lg:pl-5 xl:pl-6">
              <SectionHeading>Contact</SectionHeading>
              <ul className="mt-4 space-y-4 text-sm font-medium leading-snug text-ax-navy/85">
                <li className="flex items-center gap-1.5">
                  <ContactIcon>
                    <FaPhoneAlt className={PHONE_ICON_CLS} aria-hidden />
                  </ContactIcon>
                  <a href={`tel:${FOOTER_COPY.phone.replace(/\s/g, "")}`} className="text-ax-navy/85 hover:text-ax-navy">
                    {FOOTER_COPY.phone}
                  </a>
                </li>
                <li className="flex items-center gap-1.5">
                  <ContactIcon>
                    <svg viewBox="0 0 20 20" className={CONTACT_ICON_CLS} fill="none" stroke="currentColor" strokeWidth={1.65}>
                      <path d="M3.5 6.5 10 11l6.5-4.5M4 15h12a1.5 1.5 0 0 0 1.5-1.5V6.5A1.5 1.5 0 0 0 16 5H4a1.5 1.5 0 0 0-1.5 1.5v7A1.5 1.5 0 0 0 4 15Z" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </ContactIcon>
                  <a href={`mailto:${FOOTER_COPY.email}`} className="text-ax-navy/85 hover:text-ax-navy">
                    {FOOTER_COPY.email}
                  </a>
                </li>
                <li className="flex items-start gap-1.5">
                  <ContactIcon>
                    <svg viewBox="0 0 20 20" className={CONTACT_ICON_CLS} fill="none" stroke="currentColor" strokeWidth={1.65}>
                      <path d="M10 17s5-3.8 5-8.5a5 5 0 1 0-10 0c0 4.7 5 8.5 5 8.5Z" strokeLinecap="round" strokeLinejoin="round" />
                      <circle cx="10" cy="8.5" r="1.5" />
                    </svg>
                  </ContactIcon>
                  <span className="max-w-[13.5rem] leading-[1.55] lg:max-w-none">{FOOTER_COPY.address}</span>
                </li>
              </ul>
            </div>

            <div className="h-fit self-start sm:col-span-2 lg:col-span-1">
              <FooterNewsletter />
            </div>
          </div>
        </div>
      </div>

      <FooterCopyrightBar />
    </footer>
  );
}