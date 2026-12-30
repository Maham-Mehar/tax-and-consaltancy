import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Sora } from "next/font/google";
import { ScrollToTopOnNavigate } from "@/components/scroll-to-top-on-navigate";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "AccuTax",
    template: "%s | AccuTax",
  },
  description:
    "Professional tax filing, business registration, and regulatory compliance for Pakistan.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${sora.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ax-bg text-ax-text">
        <ScrollToTopOnNavigate />
        {children}
      </body>
    </html>
  );
}