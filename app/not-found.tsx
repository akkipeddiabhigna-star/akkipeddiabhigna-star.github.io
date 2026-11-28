import Link from "next/link";
import { featuredProjects } from "@/content/projects";
import { ArrowRight } from "@/components/icons";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[85vh] items-center overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="aurora grain absolute bottom-[-20%] left-[-10%] h-[500px] w-[600px] rounded-full opacity-30 blur-[70px]" />
      </div>

      <div className="mx-auto w-full max-w-6xl px-5 py-24 sm:px-8">
        <p className="font-mono text-sm uppercase tracking-[0.2em] text-green">Error 404</p>
        <h1 className="font-display font-condensed font-[850] mt-4 text-[length:var(--text-display)] leading-[0.96] text-ink">
          This page didn&rsquo;t make the cut.
        </h1>
        <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">
          The link you followed doesn&rsquo;t point anywhere on this site. Here&rsquo;s the way back —
          or jump straight to a case study.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper transition-transform hover:-translate-y-0.5"
          >
            Back to home
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/#work"
            className="link-underline inline-flex items-center py-3 text-sm font-medium text-ink"
          >
            See selected work
          </Link>
        </div>

        <ul className="mt-14 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line-strong bg-line-strong sm:grid-cols-3">
          {featuredProjects.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/work/${p.slug}`}
                className="flex h-full flex-col justify-between gap-6 bg-paper p-6 transition-colors hover:bg-paper-2"
              >
                <span className="font-mono text-xs uppercase tracking-[0.15em] text-green">
                  {p.category}
                </span>
                <span className="font-display text-lg font-extrabold leading-tight tracking-tight text-ink">
                  {p.title}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
