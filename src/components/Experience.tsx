import { experience, philosophy } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";
import { Check } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-28">
      <SectionHeading
        index="5"
        id="experience"
        title="Experience"
        subtitle="Internship, freelance, and open-source work that goes beyond coursework."
      />

      <div className="grid lg:grid-cols-[1.3fr_1fr] gap-10">
        <div className="space-y-5">
          {experience.map((e) => (
            <div
              key={e.role + e.org}
              className="rounded-lg border border-border bg-bg-raised p-5"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-mono text-base text-text">{e.role}</h3>
                <span className="font-mono text-xs text-text-dim">{e.period}</span>
              </div>
              <p className="mt-1 text-sm text-green font-mono">{e.org}</p>
              <p className="mt-3 text-sm text-text-muted leading-relaxed">
                {e.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-lg border border-border bg-bg-inset p-5">
          <div className="font-mono text-xs text-text-dim mb-4">
            // README.md — development philosophy
          </div>
          <ul className="space-y-3">
            {philosophy.map((p) => (
              <li key={p} className="flex items-start gap-2.5 text-sm text-text-muted">
                <Check size={15} className="mt-0.5 text-green shrink-0" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
