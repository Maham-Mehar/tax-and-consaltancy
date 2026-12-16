import type { ReactNode } from "react";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-full border-t border-zinc-800 bg-zinc-100 dark:bg-zinc-900/40">
      {children}
    </div>
  );
}