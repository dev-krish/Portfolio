type Props = {
  index: string; // e.g. "02"
  title: string;
  subtitle?: string;
  id: string;
};

export default function SectionHeading({ index, title, subtitle, id }: Props) {
  return (
    <div className="mb-10 sm:mb-14">
      <div className="flex items-baseline gap-2 font-mono text-xs text-text-dim">
        <span className="text-amber">@@</span>
        <span>
          -0,0 <span className="text-green">+1,{index}</span>
        </span>
        <span className="text-amber">@@</span>
        <span className="text-text-dim/60">{id}.tsx</span>
      </div>
      <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-text font-mono">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-text-muted leading-relaxed">{subtitle}</p>
      )}
    </div>
  );
}
