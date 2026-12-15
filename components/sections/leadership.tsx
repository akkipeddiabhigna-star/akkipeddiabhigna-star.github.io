import { leadership } from "@/content/leadership";
import { Reveal } from "@/components/reveal";

/** Dark leadership cards. Sits between the story and the contact CTA. */
export function Leadership() {
  return (
    <section id="leadership" data-nav="dark" className="scroll-mt-16 bg-void text-paper">
      <div className="mx-auto max-w-6xl px-5 pb-8 pt-4 sm:px-8">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-paper/55">Leadership</p>
        </Reveal>
        <ul className="mt-8 grid gap-6 md:grid-cols-2">
          {leadership.map((role, i) => (
            <Reveal key={role.title + role.org} as="li" delay={i * 60}>
              <div className="h-full rounded-2xl border border-white/[0.08] bg-white/[0.03] p-7 sm:p-9">
                <h3 className="font-display text-2xl font-[850] leading-tight text-paper sm:text-3xl">
                  {role.title}
                </h3>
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
