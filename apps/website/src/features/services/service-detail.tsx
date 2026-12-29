import Link from "next/link";
import type { AccuTaxServiceDefinition } from "@accutax/types";
import { bootstrapServiceModules, getServiceModule } from "@accutax/backend";

interface ServiceDetailProps {
  service: AccuTaxServiceDefinition;
}

export function ServiceDetail({ service }: ServiceDetailProps) {
  bootstrapServiceModules();
  const workflow = getServiceModule(service.slug);

  return (
    <div className="mt-10 space-y-10">
      <Link href="/services" className="text-sm text-ax-accent hover:text-ax-accent-soft">
        ← Services
      </Link>
      <div className="border border-ax-border bg-ax-surface p-8">
        <p className="text-ax-text-muted">{service.description}</p>
        <Link
          href="/book-a-consultation"
          className="mt-8 inline-flex rounded-lg bg-[linear-gradient(90deg,#01c2fd_0%,#0088fc_50%,#0136e9_100%)] px-6 py-3 text-sm font-semibold text-white shadow-[0_6px_18px_-6px_rgba(0,136,252,0.6)] transition hover:brightness-110"
        >
          Book a Consultation
        </Link>
      </div>
      {workflow ? (
        <section className="border-t border-ax-border pt-8">
          <ol className="space-y-3">
            {workflow.steps.map((step) => (
              <li
                key={step.id}
                className="border-l-2 border-ax-accent/40 pl-4 text-sm text-ax-text-muted"
              >
                {step.title}
              </li>
            ))}
          </ol>
        </section>
      ) : null}
    </div>
  );
}