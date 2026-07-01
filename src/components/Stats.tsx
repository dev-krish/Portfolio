import { stats } from "@/data/portfolio";

export default function Stats() {
  return (
    <section className="border-y border-border bg-bg-inset">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-8">
        <p className="font-mono text-xs text-text-dim mb-6">
          $ git diff --stat career/
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="font-mono text-2xl sm:text-3xl font-semibold text-green">
                {s.diff}
                {s.value}
              </div>
              <div className="mt-1 text-sm text-text-muted">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
