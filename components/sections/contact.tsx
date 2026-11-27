import { profile } from "@/content/profile";
import { Reveal } from "@/components/reveal";
import { CopyEmail } from "@/components/copy-email";
import { LinkedInIcon, DocIcon, ArrowUpRight } from "@/components/icons";

export function Contact() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-24 overflow-hidden bg-night text-paper"
    >
      {/* Atmospheric closer — the reference's green→blue wash, restrained */}
      <div className="aurora grain pointer-events-none absolute inset-0 opacity-90" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-36">
        <Reveal>
          <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-green-bright">
            <span className="text-paper/50">05</span> Contact
          </p>
        </Reveal>

        <Reveal delay={60}>
          <h2 className="font-display font-black-display mt-5 max-w-4xl text-[length:var(--text-display)] leading-[0.94]">
            Let&rsquo;s build something worth deciding on.
          </h2>
        </Reveal>

        <Reveal delay={120}>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-paper/70">{profile.contactLede}</p>
        </Reveal>

        <Reveal delay={180}>
          <div className="mt-10">
            <CopyEmail />
          </div>
        </Reveal>

        <Reveal delay={240}>
          <ul className="mt-14 flex flex-wrap gap-x-8 gap-y-4 border-t border-night-line pt-8 text-sm">
            <li>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 text-paper/80 transition-colors hover:text-paper"
              >
                <LinkedInIcon className="h-4 w-4" />
                {profile.linkedinLabel}
                <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
              </a>
            </li>
            <li>
              <a
                href={profile.resumeHref}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 text-paper/80 transition-colors hover:text-paper"
              >
                <DocIcon className="h-4 w-4" />
                Download résumé
                <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
              </a>
            </li>
            <li className="font-mono text-paper/50">{profile.phone}</li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
