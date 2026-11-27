import { experience } from "@/content/experience";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 border-t border-line bg-paper-2">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          index="04"
          eyebrow="Experience"
          title="Six years of quant work before the M.S."
          intro="I came to data science from quantitative finance — forecasting, pipelines, and dashboards that senior stakeholders actually used to make calls."
        />

        <ol className="mt-14 border-l border-line-strong">
          {experience.map((role, i) => (
            <Reveal key={`${role.company}-${role.period}`} as="li" delay={i * 40}>
              <div className="relative pb-12 pl-8 sm:pl-12">
                <span className="absolute -left-[6.5px] top-2 h-3 w-3 rounded-full border-2 border-paper-2 bg-green" />
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="font-display text-xl font-extrabold tracking-tight text-ink">
                    {role.title}
                  </h3>
                  <p className="font-mono text-xs text-muted">{role.period}</p>
                </div>
                <p className="mt-1 text-sm text-ink-soft">
                  {role.company} · {role.location}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {role.points.map((pt, j) => (
                    <li key={j} className="flex gap-3 text-[0.95rem] leading-relaxed text-muted">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-line-strong" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
