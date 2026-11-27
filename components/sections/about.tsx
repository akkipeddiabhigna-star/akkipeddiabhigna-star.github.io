import Image from "next/image";
import { profile } from "@/content/profile";
import { education } from "@/content/experience";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export function About() {
  return (
    <section id="about" className="scroll-mt-24 border-t border-line bg-paper">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Portrait */}
          <Reveal className="order-1 lg:order-none">
            <div className="relative mx-auto max-w-sm lg:sticky lg:top-28">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-card)] border border-line-strong">
                <Image
                  src="/headshot.jpg"
                  alt={`${profile.name}, ${profile.role}`}
                  fill
                  sizes="(max-width: 1024px) 90vw, 400px"
                  className="object-cover"
                  priority={false}
                />
              </div>
              <p className="mt-3 font-mono text-xs text-faint">
                {profile.location} · {profile.role}
              </p>
            </div>
          </Reveal>

          <div>
            <SectionHeading
              index="01"
              eyebrow="About"
              title="Where statistics meets the P&L"
            />

            <Reveal>
              <div className="mt-8 space-y-5 text-lg leading-relaxed text-ink-soft">
                {profile.about.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </Reveal>

            {/* Education */}
            <Reveal delay={120}>
              <div className="mt-10 border-t border-line pt-8">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-green">Education</p>
                <ul className="mt-5 space-y-5">
                  {education.map((e) => (
                    <li key={e.school}>
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <p className="font-display text-lg font-extrabold text-ink">{e.degree}</p>
                        <p className="font-mono text-xs text-muted">{e.detail}</p>
                      </div>
                      <p className="text-sm text-muted">{e.school}</p>
                      {e.coursework && (
                        <p className="mt-1 text-sm text-faint">{e.coursework}</p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
