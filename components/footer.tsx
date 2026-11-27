import Link from "next/link";
import { profile } from "@/content/profile";
import { LinkedInIcon, MailIcon, DocIcon } from "@/components/icons";

export function Footer() {
  const year = 2026; // static build year; update if you prefer a live year

  return (
    <footer className="border-t border-line bg-paper-2">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-display text-2xl font-extrabold text-ink">{profile.name}</p>
            <p className="mt-1 text-sm text-muted">
              {profile.role} · {profile.location}
            </p>
          </div>

          <ul className="flex flex-wrap items-center gap-5 text-sm">
            <li>
              <a
                href={`mailto:${profile.email}`}
                className="link-underline inline-flex items-center gap-2 text-ink-soft hover:text-ink"
              >
                <MailIcon className="h-4 w-4" /> Email
              </a>
            </li>
            <li>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="link-underline inline-flex items-center gap-2 text-ink-soft hover:text-ink"
              >
                <LinkedInIcon className="h-4 w-4" /> LinkedIn
              </a>
            </li>
            <li>
              <a
                href={profile.resumeHref}
                target="_blank"
                rel="noreferrer"
                className="link-underline inline-flex items-center gap-2 text-ink-soft hover:text-ink"
              >
                <DocIcon className="h-4 w-4" /> Résumé
              </a>
            </li>
          </ul>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-6 text-xs text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {profile.name}. Built with Next.js.</p>
          <p className="font-mono">Designed &amp; coded to make the modeling reach a decision.</p>
        </div>
      </div>
    </footer>
  );
}
