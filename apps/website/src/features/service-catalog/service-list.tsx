import Link from "next/link";
import { ACCUTAX_SERVICE_CATALOG } from "@accutax/types";

export function ServiceList() {
  return (
    <ul className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 lg:gap-5">
      {ACCUTAX_SERVICE_CATALOG.map((service) => (
        <li
          key={service.slug}
          className="border border-ax-border bg-ax-surface p-6 transition hover:border-ax-accent/40"
        >
          <Link href={service.href} className="block space-y-3">
            <h2 className="font-display text-lg font-semibold text-ax-text">
              {service.name}
            </h2>
            <p className="text-sm leading-relaxed text-ax-text-muted">
              {service.description}
            </p>
            <span className="text-sm font-semibold text-ax-accent">View service →</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}