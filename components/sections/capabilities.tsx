import { capabilities } from "@/content/experience";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";

export function Capabilities() {
  return (
    <section id="capabilities" className="scroll-mt-24 border-t border-line bg-paper">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          index="03"
          eyebrow="Capabilities"
          title="From the model to the meeting"
          intro="I can build the thing and stand in the room to explain why it should change a decision. Here's the range."
        />

        <ul className="mt-12 divide-y divide-line border-y border-line">
          {capabilities.map((c, i) => (
            <Reveal key={c.title} as="li" delay={i * 40}>
              <div className="grid gap-4 py-7 sm:grid-cols-12 sm:items-start sm:gap-8">
                <h3 className="font-display text-xl font-extrabold tracking-tight text-ink sm:col-span-4">
                  {c.title}
                </h3>
                <p className="text-[0.975rem] leading-relaxed text-muted sm:col-span-5">{c.detail}</p>
                <ul className="flex flex-wrap gap-2 sm:col-span-3 sm:justify-end">
                  {c.tools.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-line-strong px-3 py-1 font-mono text-xs text-ink-soft"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
