import { Reveal } from "@/components/design-system/reveal";
import { TOOL_RESOURCES, TOOLS_COPY } from "../data/homepage-content";

export function ToolsResourcesSection() {
  return (
    <section
      id="tools"
      className="scroll-mt-24 border-b border-ax-border bg-ax-surface py-20 lg:py-28"
      aria-labelledby="tools-heading"
    >
      <div className="ax-container">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ax-accent">
            {TOOLS_COPY.eyebrow}
          </p>
          <h2
            id="tools-heading"
            className="mt-4 font-display text-3xl font-semibold text-ax-navy md:text-4xl"
          >
            {TOOLS_COPY.h2}
          </h2>
          <p className="mt-4 text-lg text-ax-text-muted">{TOOLS_COPY.intro}</p>
        </Reveal>

        <ul className="mt-12 space-y-4">
          {TOOL_RESOURCES.map((tool, i) => (
            <Reveal key={tool.title} delay={i * 0.05}>
              <li className="ax-card flex flex-col gap-4 rounded-2xl px-6 py-6 md:flex-row md:items-center md:justify-between md:px-8">
                <div className="max-w-2xl">
                  <h3 className="font-display text-lg font-semibold text-ax-navy">
                    {tool.title}
                  </h3>
                  <p className="mt-2 text-sm text-ax-text-muted">{tool.description}</p>
                </div>
                <a
                  href={tool.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 text-sm font-semibold text-ax-accent hover:text-[#1d5ad4]"
                >
                  {tool.cta} ↗
                </a>
              </li>
            </Reveal>
          ))}
        </ul>

        <p className="mt-8 text-sm text-ax-text-muted">{TOOLS_COPY.note}</p>
      </div>
    </section>
  );
}