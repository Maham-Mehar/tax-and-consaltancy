import type { ReactNode } from "react";

export default function CustomerLayout({ children }: { children: ReactNode }) {
  return <div className="min-h-full bg-ax-bg text-ax-text">{children}</div>;
}