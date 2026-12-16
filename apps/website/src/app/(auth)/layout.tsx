import type { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-[70vh] flex-1 items-center justify-center bg-ax-bg-secondary px-6 py-12">
      <div className="w-full max-w-md">{children}</div>
    </div>
  );
}