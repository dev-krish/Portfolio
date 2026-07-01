import { openSource } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";

export default function OpenSource() {
  return (
    <section id="open-source" className="bg-bg-inset border-y border-border">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-28">
        <SectionHeading
          index="8"
          id="open-source"
          title="Open Source Impact"
          subtitle={openSource.intro}
        />

        <div className="font-mono text-base  group-hover:text-green transition-colors text-slate-500 mb-2">
         {openSource.prs}
        </div>

        <div className="rounded-lg border border-border bg-bg-raised overflow-hidden">
          <div className="flex items-center gap-2 border-b border-border px-4 py-2.5 font-mono text-xs text-text-dim">
            <span>contributions.diff</span>
          </div>
          <div>
            {openSource.contributions.map((c, idx) => (
              <div
                key={c.area}
                className={`flex gap-4 px-4 py-3 font-mono text-sm ${
                  idx !== openSource.contributions.length - 1
                    ? "border-b border-border-soft"
                    : ""
                }`}
              >
                <span className="text-green select-none">+</span>
                <div>
                  <span className="text-text">{c.area}</span>
                  <span className="text-text-dim">
                    {" — "}
                    {c.detail}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
