import type { ReactNode } from "react";

interface MarketingPageProps {
  title: string;
  description?: string;
  children?: ReactNode;
}

export function MarketingPage({ title, description, children }: MarketingPageProps) {
  return (
    <div className="ax-container py-14 lg:py-20">
      <header className="max-w-3xl border-b border-ax-border pb-8">
        <h1 className="font-display text-3xl font-semibold tracking-tight text-ax-text md:text-4xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-4 text-lg leading-relaxed text-ax-text-muted">{description}</p>
        ) : null}
      </header>
      <div className="mt-10 text-ax-text-muted">{children}</div>
    </div>
  );
}