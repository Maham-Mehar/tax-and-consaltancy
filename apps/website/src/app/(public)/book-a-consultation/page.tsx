import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactSection } from "@/features/home/sections/contact-section";
import { SiteFooter } from "@/features/home/site-footer";
import { SiteHeader } from "@/features/home/site-header";

export const metadata: Metadata = {
  title: "Book a Consultation | AccuTax",
  description:
    "Tell us what you are working on and we will help identify the tax, accounting or business support you need.",
};

export default function BookAConsultationPage() {
  return (
    <>
      <SiteHeader />
      <main className="relative z-10 bg-ax-bg">
        <Suspense fallback={null}>
          <ContactSection />
        </Suspense>
      </main>
      <SiteFooter />
    </>
  );
}