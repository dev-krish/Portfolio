import { skillGroups } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";

export default function Skills() {
  return (
    <section id="skills" className="bg-bg-inset border-y border-border">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-28">
        <SectionHeading
          index="7"
          id="skills"
          title="Stack"
          subtitle="Tools I reach for by default, grouped by where they sit in a project — plus what I'm actively leveling up right now."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skillGroups.map((group) => (
            <div
              key={group.label}
              className={`rounded-lg border p-5 ${
                group.current
                  ? "border-amber/30 bg-amber-bg"
                  : "border-border bg-bg-raised"
              }`}
            >
              <div className="flex items-center gap-2 font-mono text-xs mb-3.5">
                <span className={group.current ? "text-amber" : "text-green"}>
                  {group.current ? "// wip" : "//"}
                </span>
                <span className="text-text-muted">{group.label}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded border border-border-soft bg-bg px-2 py-1 font-mono text-xs text-text"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
