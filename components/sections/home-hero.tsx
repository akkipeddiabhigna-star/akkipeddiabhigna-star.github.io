import { profile } from "@/content/profile";
import { HeroCards } from "@/components/hero-cards";

/**
 * Dark opening section: availability line, oversized condensed name, lede,
 * and three tilted cards. Ends in a black → green/blue → paper glow.
 */
export function HomeHero() {
  return (
    <section id="top" data-nav="dark" className="relative bg-void text-paper">
      <div className="mx-auto max-w-6xl px-5 pt-28 sm:px-8 sm:pt-36">
        <p className="animate-rise flex items-start gap-3 text-sm text-paper/60">
          <span className="relative mt-1.5 flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-mint" />
          </span>
          <span>{profile.location} · {profile.availability}</span>
        </p>

        <h1
          className="font-display font-condensed animate-rise mt-4 text-[length:var(--text-hero)] font-[850] leading-[0.88]"
          style={{ animationDelay: "80ms" }}
        >
          {profile.shortName}
        </h1>

        <p
          className="animate-rise mt-6 max-w-2xl text-lg leading-relaxed text-paper/70 sm:text-xl"
          style={{ animationDelay: "160ms" }}
        >
          {profile.heroLede}
        </p>

        <div className="animate-rise relative z-10 mt-14 sm:mt-16" style={{ animationDelay: "260ms" }}>
          <HeroCards />
        </div>
      </div>

      {/* The tone change: black melts through the green/blue band into paper */}
      <div className="fade-to-paper h-44 sm:h-60" aria-hidden="true" />
    </section>
  );
}
