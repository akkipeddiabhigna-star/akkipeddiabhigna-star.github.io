import Image from "next/image";
import Link from "next/link";
import { featuredProjects, projects } from "@/content/projects";
import { Reveal } from "@/components/reveal";
import { ArrowUpRight } from "@/components/icons";

const tints = ["bg-[#e4efe8]", "bg-[#e3e9f3]", "bg-[#ecebe4]"];

/**
 * Selected work as titled tiles: a header bar, a visual (chart or headline
 * metric), and a category footer. The last tile links to the full list.
 */
export function FeaturedWork() {
  return (
    <section id="work" className="scroll-mt-24 bg-paper">
      <div className="mx-auto max-w-6xl px-5 pb-20 sm:px-8 sm:pb-28">
        <Reveal>
          <h2 className="font-display font-condensed text-[length:var(--text-section)] font-[850] leading-[0.95] text-ink">
            Work that reached a decision
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {featuredProjects.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 70}>
              <Link
                href={`/work/${p.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-white shadow-[0_1px_0_rgba(23,22,15,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgba(23,22,15,0.45)]"
              >
                <div className="flex items-center justify-between gap-3 border-b border-line bg-cloud px-4 py-2.5">
                  <p className="truncate text-sm font-semibold text-ink">{p.tagline}</p>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
                </div>

                <div className={`relative aspect-[16/10] overflow-hidden ${p.image ? "bg-white" : tints[i % tints.length]}`}>
                  {p.image ? (
                    <Image
                      src={p.image.src}
                      alt={p.image.alt}
                      fill
                      sizes="(min-width: 640px) 560px, 100vw"
                      className="object-contain p-4 transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center px-6 text-center">
                      <p className="font-display font-condensed text-5xl font-[850] text-ink sm:text-6xl">
                        {p.metrics[0].value}
                      </p>
                      <p className="mt-3 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-ink-soft">
                        {p.metrics[0].label}
                      </p>
                    </div>
                  )}
                </div>

                <p className="mt-auto border-t border-line px-4 py-2.5 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-faint">
                  {p.category}
                </p>
              </Link>
            </Reveal>
          ))}

          <Reveal delay={70}>
            <Link
              href="/work"
              className="group flex h-full min-h-[14rem] flex-col justify-between rounded-xl bg-ink p-6 text-paper transition-transform duration-300 hover:-translate-y-1"
            >
              <p className="text-sm text-paper/60">More case studies</p>
              <div>
                <p className="font-display font-condensed text-5xl font-[850] leading-none">
                  All {projects.length} projects
                </p>
                <p className="mt-3 flex items-center gap-2 text-sm text-paper/70">
                  {projects.length - featuredProjects.length} more full write-ups
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </p>
              </div>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
