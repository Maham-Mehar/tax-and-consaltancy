import type { ReactNode } from "react";
import { SiteFooter } from "@/features/home/site-footer";
import { SiteHeader } from "@/features/home/site-header";

export function MarketingShell({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main className="min-h-[60vh] border-t border-ax-border">{children}</main>
      <SiteFooter />
    </>
  );
}