import { profile } from "@/content/profile";
import { Reveal } from "@/components/reveal";
import { CopyEmail } from "@/components/copy-email";
import { LinkedInIcon, DocIcon, ArrowUpRight } from "@/components/icons";

/** Closing call to action. Sits inside the dark block, right after the story. */
export function Contact() {
  return (
    <section id="contact" data-nav="dark" className="relative scroll-mt-16 overflow-hidden bg-void text-paper">
      {/* Low glow along the bottom edge, echoing the hero band */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-64 opacity-50 blur-[60px]"
        style={{ background: "linear-gradient(90deg, #6fd3b0, #8fb4d0 40%, #3d4fc4 75%, transparent)" }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-5 pb-28 pt-12 sm:px-8 sm:pb-36">
        <div className="rounded-3xl border border-white/[0.08] bg-white/[0.03] p-8 sm:p-14">
          <Reveal>
            <p className="text-sm text-paper/60">{profile.ctaCaption}</p>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="font-display font-condensed mt-3 max-w-3xl text-[length:var(--text-display)] font-[850] leading-[0.92]">
              {profile.ctaLabel}?
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-paper/65">{profile.contactLede}</p>
          </Reveal>
          <Reveal delay={180}>
            <div className="mt-10">
              <CopyEmail />
            </div>
          </Reveal>
          <Reveal delay={240}>
            <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/[0.08] pt-8 text-sm">
              <li>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 text-paper/75 transition-colors hover:text-paper"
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
                  className="group inline-flex items-center gap-2 text-paper/75 transition-colors hover:text-paper"
                >
                  <DocIcon className="h-4 w-4" />
                  Download résumé
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                </a>
              </li>
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
