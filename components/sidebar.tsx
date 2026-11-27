import Image from "next/image";
import { profile } from "@/content/profile";
import { ArrowUpRight } from "@/components/icons";

/**
 * Persistent left column on the homepage: photo, headline, and one CTA.
 * Stays sticky on desktop while the project grid scrolls beside it.
 */
export function Sidebar() {
  return (
    <aside className="flex flex-col gap-5 lg:sticky lg:top-28 lg:w-[340px] lg:shrink-0">
      <div className="overflow-hidden rounded-2xl bg-cloud">
        <Image
          src="/headshot.jpg"
          alt={profile.name}
          width={480}
          height={480}
          priority
          className="h-auto w-full object-cover grayscale contrast-[1.05]"
        />
      </div>

      <div className="rounded-2xl bg-cloud p-6">
        <p className="font-display text-[1.6rem] font-extrabold leading-[1.18] tracking-[-0.02em] text-ink">
          {profile.heroLede}
        </p>
        <p className="mt-4 text-sm text-muted">
          {profile.role} · {profile.location}
        </p>
      </div>

      <div>
        <p className="mb-2 text-sm text-muted">{profile.ctaCaption}</p>
        <a
          href={`mailto:${profile.email}`}
          className="group flex w-full items-center justify-between rounded-full bg-ink px-5 py-3.5 text-sm font-medium text-paper transition-transform duration-200 hover:-translate-y-0.5"
        >
          {profile.ctaLabel}
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </aside>
  );
}
