import { leadership } from "@/content/leadership";
import { skillGroups, degrees } from "@/content/skills";
import { Reveal } from "@/components/reveal";

const card = "h-full rounded-2xl border border-white/[0.08] bg-white/[0.03] p-7 sm:p-9";

/** Dark "Skills, education & leadership" block. Sits between the story and the contact CTA. */
export function Leadership() {
  return (
    <section id="skills" data-nav="dark" className="scroll-mt-16 bg-void text-paper">
      <div className="mx-auto max-w-6xl px-5 pb-8 pt-10 sm:px-8 sm:pt-16">
        <Reveal>
          <h2 className="font-display font-condensed text-[length:var(--text-display)] font-[850] leading-[0.92]">
            Skills, education &amp; leadership
          </h2>
        </Reveal>

        {/* Skills */}
        <ul className="mt-12 grid gap-6 lg:grid-cols-3">
          {skillGroups.map((group, i) => (
            <Reveal key={group.title} as="li" delay={i * 60}>
              <div className={card}>
                <h3 className="font-display text-2xl font-[850] leading-tight">{group.title}</h3>
                <ul className="mt-6 flex flex-wrap gap-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full bg-white/[0.06] px-3.5 py-1.5 text-sm text-paper/85"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ul>

        {/* Education */}
        <ul className="mt-6 grid gap-6 md:grid-cols-2">
          {degrees.map((d, i) => (
            <Reveal key={d.title} as="li" delay={i * 60}>
              <div className={card}>
                <h3 className="font-display text-2xl font-[850] leading-tight sm:text-3xl">{d.title}</h3>
                <p className="mt-4 text-[0.98rem] leading-relaxed text-paper/60">{d.school}</p>
                {d.honor && (
                  <p className="mt-5 inline-block rounded-full bg-mint/15 px-3.5 py-1.5 text-sm font-medium text-mint">
                    {d.honor}
                  </p>
                )}
              </div>
            </Reveal>
          ))}
        </ul>

        {/* Leadership */}
        <Reveal>
          <p className="mt-16 font-mono text-xs uppercase tracking-[0.2em] text-paper/55">Leadership</p>
        </Reveal>
        <ul className="mt-8 grid gap-6 md:grid-cols-2">
          {leadership.map((role, i) => (
            <Reveal key={role.title + role.org} as="li" delay={i * 60}>
              <div className={card}>
                <h3 className="font-display text-2xl font-[850] leading-tight sm:text-3xl">{role.title}</h3>
                <p className="mt-4 text-[0.98rem] text-paper/60">{role.org}</p>
                {role.line && (
                  <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-paper/70">{role.line}</p>
                )}
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
