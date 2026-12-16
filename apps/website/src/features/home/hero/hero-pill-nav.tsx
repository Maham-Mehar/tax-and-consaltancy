"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

const LINKS = [
  { label: "About Us", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "How It Works", href: "/#how-we-work" },
  { label: "Contact", href: "/#contact" },
] as const;

export function HeroPillNav() {
  const reduced = useReducedMotion();

  return (
    <motion.header
      className="relative z-[60]"
      initial={reduced ? false : { opacity: 0, y: -16 }}
      animate={reduced ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <nav
        className="flex h-16 w-full items-center gap-4 px-3 sm:px-5 md:h-[72px] xl:px-10"
        aria-label="Main"
      >
        <Link href="/" className="shrink-0 pr-1 md:pr-2">
          <Image
            src="/accutax-logo-dark.png"
            alt="AccuTax"
            width={128}
            height={36}
            className="h-10 w-auto md:h-12"
            priority
          />
        </Link>

        <ul className="ml-auto hidden items-center gap-6 md:flex lg:gap-10">
          {LINKS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="whitespace-nowrap text-[0.9rem] font-medium text-[#0b0d56]/80 transition hover:text-[#4b22f0] lg:text-[1.02rem]"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex shrink-0 items-center gap-2 md:ml-6 lg:ml-10">
          <Link
            href="/login"
            className="whitespace-nowrap rounded-full bg-gradient-to-r from-[#4b22f0] to-[#6d3cff] px-5 py-2 text-xs font-semibold text-white shadow-[0_8px_22px_-8px_rgba(75,34,240,0.8),inset_0_1px_0_rgba(255,255,255,0.25)] transition hover:brightness-110 md:px-8 md:py-2.5 md:text-sm lg:px-9 lg:py-3 lg:text-[0.95rem]"
          >
            Sign In
          </Link>
        </div>
      </nav>
    </motion.header>
  );
}