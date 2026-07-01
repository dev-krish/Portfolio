import { journey } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";

export default function Journey() {
  return (
    <section id="journey" className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-28">
      <SectionHeading
        index="9"
        id="journey"
        title="git log --oneline --reverse"
        subtitle="The path from a first console.log to shipping production code, told the way a repository actually remembers it."
      />

      <ol className="relative border-l border-border pl-6 sm:pl-8">
        {journey.map((commit) => (
          <li key={commit.hash} className="relative pb-10 last:pb-0">
            <span
              className={`absolute -left-[calc(1.5rem+5px)] sm:-left-[calc(2rem+5px)] top-1 h-2.5 w-2.5 rounded-full ring-4 ring-bg ${
                commit.current ? "bg-amber" : "bg-green"
              }`}
            />
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <code
                className={`font-mono text-xs ${
                  commit.current ? "text-amber" : "text-green"
                }`}
              >
                {commit.hash}
              </code>
              <h3 className="font-mono text-base sm:text-lg text-text">
                {commit.title}
              </h3>
              {commit.current && (
                <span className="rounded-full border border-amber/40 bg-amber-bg px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide text-amber">
                  HEAD
                </span>
              )}
            </div>
            <p className="mt-1.5 text-sm text-text-muted leading-relaxed max-w-xl">
              {commit.detail}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
