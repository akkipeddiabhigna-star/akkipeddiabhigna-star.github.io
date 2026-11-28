import { Reveal } from "@/components/reveal";

type Props = {
  index?: string;
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  className?: string;
};

export function SectionHeading({ index, eyebrow, title, intro, className = "" }: Props) {
  return (
    <div className={`max-w-3xl ${className}`}>
      <Reveal>
        <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-green">
          {index && <span className="text-faint">{index}</span>}
          {eyebrow}
        </p>
      </Reveal>
      <Reveal delay={60}>
        <h2 className="font-display font-condensed mt-4 text-[length:var(--text-section)] font-[850] leading-[0.95] text-ink">
          {title}
        </h2>
      </Reveal>
      {intro && (
        <Reveal delay={120}>
          <p className="mt-5 text-lg leading-relaxed text-muted">{intro}</p>
        </Reveal>
      )}
    </div>
  );
}
