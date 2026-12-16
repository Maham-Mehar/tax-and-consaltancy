import type { ReactNode } from "react";

interface PageShellProps {
  title: string;
  description?: string;
  children?: ReactNode;
}

export function PageShell({ title, description, children }: PageShellProps) {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-4 px-6 py-10">
      <header className="space-y-2 border-b border-[rgba(154,168,189,0.14)] pb-6">
        <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#62c5f5]">
          AccuTax
        </p>
        <h1 className="font-[family-name:var(--font-sora),system-ui,sans-serif] text-3xl font-semibold tracking-tight text-[#f5f7fc]">
          {title}
        </h1>
        {description ? (
          <p className="max-w-3xl text-base text-[#9aa8bd]">{description}</p>
        ) : null}
      </header>
      {children}
    </main>
  );
}