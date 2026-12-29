import type { ReactNode } from "react";

const ABOUT_SECTION_TITLE_CLASS =
  "mt-4 font-display text-[1.85rem] font-bold leading-[1.15] tracking-tight text-ax-navy sm:text-[2.15rem] lg:text-[2.35rem] xl:text-[2.55rem]";

const ABOUT_SECTION_EYEBROW_CLASS =
  "font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#0088fc] sm:text-[0.8125rem]";

/** Small blue label above section titles (no decorative line). */
export function AboutSectionEyebrow({
  children,
  className = "",
}: {
  children: string;
  className?: string;
}) {
  return <p className={`${ABOUT_SECTION_EYEBROW_CLASS} ${className}`.trim()}>{children}</p>;
}

/** @deprecated Use `AboutSectionEyebrow` */
export function AboutSplitColumnEyebrow({ children }: { children: string }) {
  return <AboutSectionEyebrow>{children}</AboutSectionEyebrow>;
}

/** Section h2 — single navy colour across About. */
export function AboutSectionTitle({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2 id={id} className={`${ABOUT_SECTION_TITLE_CLASS} ${className}`.trim()}>
      {children}
    </h2>
  );
}

/** Story column h2 — exactly two lines, single navy colour. */
export function AboutSectionTwoLineTitle({
  id,
  line1,
  line2,
  className = "",
}: {
  id?: string;
  line1: string;
  line2: string;
  className?: string;
}) {
  return (
    <AboutSectionTitle id={id} className={`mt-0 leading-[1.22] ${className}`.trim()}>
      <span className="block">{line1}</span>
      <span className="block">{line2}</span>
    </AboutSectionTitle>
  );
}

/** Eyebrow + title block from shared styles (use on every About section). */
export function AboutSectionHeader({
  id,
  eyebrow,
  title,
  titleClassName = "",
  eyebrowClassName = "",
  align = "left",
}: {
  id?: string;
  eyebrow: string;
  title: string;
  titleClassName?: string;
  eyebrowClassName?: string;
  align?: "left" | "center";
}) {
  const alignClass = align === "center" ? "text-center" : "";
  return (
    <div className={alignClass}>
      <AboutSectionEyebrow className={eyebrowClassName}>{eyebrow}</AboutSectionEyebrow>
      <AboutSectionTitle id={id} className={`${titleClassName} ${align === "center" ? "mx-auto max-w-3xl" : ""}`.trim()}>
        {title}
      </AboutSectionTitle>
    </div>
  );
}

/** @deprecated Use `AboutSectionHeader` or `AboutSectionTitle` */
export function AboutSplitColumnTitle({
  id,
  title,
  lead,
  accent,
}: {
  id?: string;
  title?: string;
  lead?: string;
  accent?: string;
}) {
  const text = title ?? [lead, accent].filter(Boolean).join(" ");
  return <AboutSectionTitle id={id}>{text}</AboutSectionTitle>;
}

export function AboutSubsectionTitle({ children }: { children: string }) {
  return (
    <h3 className="mt-8 font-display text-base font-bold text-ax-navy sm:mt-9">{children}</h3>
  );
}

export function AboutSplitColumnIntro({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={`mt-5 text-base leading-relaxed text-ax-text-muted sm:text-[1.05rem] ${className}`}
    >
      {children}
    </p>
  );
}