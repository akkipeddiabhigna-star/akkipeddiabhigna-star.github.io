import { profile } from "@/content/profile";
import { Reveal } from "@/components/reveal";
import { BoltIcon, BarsIcon, TargetIcon } from "@/components/icons";

const icons = [BoltIcon, BarsIcon, TargetIcon];

/** First light section: big statement, short intro, three headline numbers. */
export function Value() {
  return (
    <section id="about" className="scroll-mt-24 bg-paper">
      <div className="mx-auto max-w-6xl px-5 pb-20 pt-4 sm:px-8 sm:pb-28">
        <Reveal>
          <h2 className="font-display font-condensed max-w-3xl text-[length:var(--text-display)] font-[850] leading-[0.92] text-ink">
            Where statistics meets the P&amp;L
          </h2>
        </Reveal>
        <Reveal delay={60}>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{profile.about[0]}</p>
        </Reveal>

        <dl className="mt-14 grid gap-10 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-line">
          {profile.headlineStats.map((s, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={s.label} delay={i * 70} className="sm:px-8 sm:first:pl-0">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-white text-ink shadow-[0_6px_14px_-8px_rgba(23,22,15,0.35)]">
                  <Icon className="h-4 w-4" />
                </span>
                <dt className="font-display mt-6 text-4xl font-[850] tracking-[-0.03em] text-ink sm:text-5xl">
                  {s.value}
                </dt>
                <dd className="mt-2 max-w-[16rem] text-sm leading-relaxed text-muted">{s.label}</dd>
              </Reveal>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
