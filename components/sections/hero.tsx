import Link from "next/link";
import { profile } from "@/content/profile";
import { HeroCluster } from "@/components/hero-cluster";
import { ArrowRight } from "@/components/icons";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 sm:pt-36">
      {/* Atmospheric wash bleeding across the base of the hero, like the reference */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[45%]" aria-hidden="true">
        <div className="aurora grain absolute inset-x-[-10%] bottom-[-30%] top-0 opacity-45 blur-[60px]" />
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-8">
          {/* Left: text */}
          <div>
            <p className="animate-rise flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-[0.2em] text-ink-soft">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-bright opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green" />
              </span>
              {profile.availability}
            </p>

            <h1 className="font-display font-black-display mt-5 text-[length:var(--text-hero)] leading-[0.86] text-ink">
              <span className="animate-rise block" style={{ animationDelay: "80ms" }}>
                Abhigna
              </span>
              <span className="animate-rise block" style={{ animationDelay: "160ms" }}>
                Sharma
              </span>
              <span
                className="animate-rise block text-transparent"
                style={{
                  animationDelay: "240ms",
                  WebkitTextStroke: "1.5px var(--color-ink)",
                }}
              >
                Akkipeddi
              </span>
            </h1>

            <p
              className="animate-rise mt-7 max-w-xl text-balance text-lg leading-relaxed text-ink-soft sm:text-xl"
              style={{ animationDelay: "320ms" }}
            >
              {profile.heroLede}
            </p>

            <div
              className="animate-rise mt-8 flex flex-wrap items-center gap-4"
              style={{ animationDelay: "400ms" }}
            >
              <Link
                href="/#work"
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-paper transition-transform duration-200 hover:-translate-y-0.5"
              >
                See the work
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/#contact"
                className="link-underline inline-flex items-center gap-2 py-3.5 text-sm font-semibold text-ink"
              >
                Get in touch
              </Link>
            </div>
          </div>

          {/* Right: personality cluster */}
          <div className="animate-rise" style={{ animationDelay: "300ms" }}>
            <HeroCluster />
          </div>
        </div>

        {/* Headline stats */}
        <dl className="animate-rise mt-16 grid grid-cols-1 gap-x-10 gap-y-8 border-t border-line-strong pt-8 sm:mt-20 sm:grid-cols-3" style={{ animationDelay: "480ms" }}>
          {profile.headlineStats.map((s) => (
            <div key={s.label}>
              <dt className="font-display font-black-display text-4xl text-ink sm:text-6xl">{s.value}</dt>
              <dd className="mt-2 max-w-[15rem] text-sm leading-snug text-muted">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
