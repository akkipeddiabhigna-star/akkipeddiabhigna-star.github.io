import Link from "next/link";
import { profile } from "@/content/profile";
import { LinkedInIcon, MailIcon, DocIcon } from "@/components/icons";

export function Footer() {
  const year = 2026; // static build year; update if you prefer a live year

  return (
    <footer data-nav="dark" className="border-t border-white/[0.07] bg-void text-paper">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-display font-condensed text-3xl font-[850] text-paper">{profile.name}</p>
            <p className="mt-1 text-sm text-paper/55">
              {profile.role} · {profile.location}
            </p>
          </div>

          <ul className="flex flex-wrap items-center gap-5 text-sm">
            <li>
              <a
                href={`mailto:${profile.email}`}
                className="link-underline inline-flex items-center gap-2 text-paper/70 hover:text-paper"
              >
                <MailIcon className="h-4 w-4" /> Email
              </a>
            </li>
            <li>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="link-underline inline-flex items-center gap-2 text-paper/70 hover:text-paper"
              >
                <LinkedInIcon className="h-4 w-4" /> LinkedIn
              </a>
            </li>
            <li>
              <a
                href={profile.resumeHref}
                target="_blank"
                rel="noreferrer"
                className="link-underline inline-flex items-center gap-2 text-paper/70 hover:text-paper"
              >
                <DocIcon className="h-4 w-4" /> Résumé
              </a>
            </li>
          </ul>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/[0.07] pt-6 text-xs text-paper/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {profile.name}. Built with Next.js.</p>
          <p className="font-mono">Designed &amp; coded to make the modeling reach a decision.</p>
        </div>
      </div>
    </footer>
  );
}
