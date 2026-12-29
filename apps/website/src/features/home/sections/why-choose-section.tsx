import Link from "next/link";
import { WHY_CHOOSE, WHY_COPY } from "../data/homepage-content";

export function WhyChooseSection() {
  return (
    <section
      className="border-b border-ax-border bg-ax-bg-secondary py-20 lg:py-28"
      aria-labelledby="why-heading"
    >
      <div className="ax-container">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ax-accent">
            {WHY_COPY.eyebrow}
          </p>
          <h2
            id="why-heading"
            className="mt-4 font-display text-3xl font-semibold text-ax-navy md:text-4xl"
          >
            {WHY_COPY.h2}
          </h2>
          <p className="mt-4 text-lg text-ax-text-muted">{WHY_COPY.intro}</p>
        </div>

        <dl className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE.map((item) => (
            <div key={item.title} className="ax-card h-full rounded-2xl p-8">
              <dt className="font-display text-lg font-semibold text-ax-navy">{item.title}</dt>
              <dd className="mt-3 text-sm leading-relaxed text-ax-text-muted">
                {item.description}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-12 text-center">
          <Link
            href="/book-a-consultation"
            className="inline-flex rounded-lg bg-[linear-gradient(90deg,#01c2fd_0%,#0088fc_50%,#0136e9_100%)] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_6px_18px_-6px_rgba(0,136,252,0.6)] transition hover:brightness-110"
          >
            {WHY_COPY.cta}
          </Link>
        </div>
      </div>
    </section>
  );
}