import { ArrowUpRight, GitBranch, Star } from "lucide-react";
import { projects } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";

const statusColor: Record<string, string> = {
  Shipped: "text-green border-green-dim/40 bg-green-bg",
  "In progress": "text-amber border-amber/40 bg-amber-bg",
  Concept: "text-text-muted border-border bg-bg",
};

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-28">
      <SectionHeading
        index="6"
        id="projects"
        title="Projects"
        subtitle="A selection of things I've built — from production full-stack apps to fast concepts built to test an idea."
      />

      <div className="grid sm:grid-cols-2 gap-5">
        {projects.map((p) => (
          <a
            key={p.name}
            href={p.link}
            className="group flex flex-col rounded-lg border border-border bg-bg-raised p-5 hover:border-green-dim/50 transition-colors"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2">
                <GitBranch size={15} className="text-text-dim" />
                <h3 className="font-mono text-base text-text group-hover:text-green transition-colors">
                  {p.name}
                </h3>
              </div>
              <ArrowUpRight
                size={16}
                className="text-text-dim group-hover:text-green transition-colors shrink-0"
              />
            </div>

            <p className="mt-3 text-sm text-text-muted leading-relaxed">
              {p.description}
            </p>

            <ul className="mt-4 space-y-1">
              {p.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2 text-xs text-text-muted">
                  <Star size={11} className="mt-0.5 text-green shrink-0" />
                  {h}
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap items-center gap-2 pt-4 border-t border-border-soft">
              <span
                className={`rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide ${statusColor[p.status]}`}
              >
                {p.status}
              </span>
              {p.tags.map((t) => (
                <span
                  key={t}
                  className="rounded border border-border-soft px-2 py-0.5 font-mono text-[10px] text-text-dim"
                >
                  {t}
                </span>
              ))}
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
