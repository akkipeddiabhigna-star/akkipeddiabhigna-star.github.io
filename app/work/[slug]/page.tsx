import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, getProject } from "@/content/projects";
import { profile } from "@/content/profile";
import { Reveal } from "@/components/reveal";
import { MetricStat } from "@/components/metric";
import { ArrowRight, ArrowUpRight } from "@/components/icons";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Case study not found" };

  const description = project.summary;
  return {
    title: project.title,
    description,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      type: "article",
      title: `${project.title} · ${profile.shortName}`,
      description,
      url: `/work/${project.slug}`,
      images: [{ url: "/opengraph-image.png", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} · ${profile.shortName}`,
      description,
    },
  };
}

/** A labelled block used for the narrative sections of the case study. */
function CaseBlock({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="grid gap-4 border-t border-line py-10 sm:grid-cols-12 sm:gap-8 sm:py-12">
      <div className="sm:col-span-4">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-green">{label}</p>
        <h2 className="font-display font-condensed mt-3 text-3xl font-[850] leading-none text-ink">
          {title}
        </h2>
      </div>
      <div className="sm:col-span-8">{children}</div>
    </section>
  );
}

export default async function CaseStudyPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const idx = projects.findIndex((p) => p.slug === slug);
  const next = projects[(idx + 1) % projects.length];

  return (
    <article className="pb-8">
      {/* Header */}
      <header className="relative overflow-hidden pt-32 sm:pt-40">
        <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
          <div className="aurora grain absolute -top-40 right-[-10%] h-[440px] w-[560px] rounded-full opacity-30 blur-[70px]" />
        </div>
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <Reveal>
            <Link
              href="/#work"
              className="link-underline inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-ink-soft"
            >
              <span aria-hidden="true">←</span> All work
            </Link>
          </Reveal>

          <Reveal delay={60}>
            <p className="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-green">
              {project.category}
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="font-display font-condensed font-[850] mt-4 max-w-4xl text-[length:var(--text-display)] leading-[0.98] text-ink">
              {project.title}
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{project.summary}</p>
          </Reveal>

          <Reveal delay={220}>
            <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t border-line pt-6 font-mono text-xs">
              <div>
                <dt className="text-faint uppercase tracking-[0.15em]">Role</dt>
                <dd className="mt-1 text-ink-soft">{project.role}</dd>
              </div>
              <div>
                <dt className="text-faint uppercase tracking-[0.15em]">Timeframe</dt>
                <dd className="mt-1 text-ink-soft">{project.timeframe}</dd>
              </div>
              <div className="min-w-[12rem] flex-1">
                <dt className="text-faint uppercase tracking-[0.15em]">Stack</dt>
                <dd className="mt-1 text-ink-soft">{project.tech.join(" · ")}</dd>
              </div>
            </dl>
          </Reveal>

          {project.links && project.links.length > 0 && (
            <Reveal delay={260}>
              <div className="mt-8 flex flex-wrap gap-3">
                {project.links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-green"
                  >
                    {l.label}
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                ))}
              </div>
            </Reveal>
          )}
        </div>
      </header>

      {/* Optional visual */}
      {project.image && (
        <Reveal>
          <figure className="mx-auto mt-14 max-w-5xl px-5 sm:px-8">
            <div className="relative overflow-hidden rounded-[var(--radius-card)] border border-line-strong bg-paper-2">
              <Image
                src={project.image.src}
                alt={project.image.alt}
                width={1600}
                height={1000}
                sizes="(max-width: 1024px) 92vw, 1024px"
                className="h-auto w-full object-contain"
              />
            </div>
            <figcaption className="mt-3 font-mono text-xs text-faint">{project.image.alt}</figcaption>
          </figure>
        </Reveal>
      )}

      {/* Metrics */}
      <div className="mx-auto mt-14 max-w-5xl px-5 sm:px-8">
        <Reveal>
          <dl className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-3">
            {project.metrics.map((m) => (
              <MetricStat key={m.label} {...m} />
            ))}
          </dl>
        </Reveal>
      </div>

      {/* Narrative */}
      <div className="mx-auto mt-10 max-w-5xl px-5 sm:px-8">
        <CaseBlock label="Problem" title="What needed solving">
          <p className="text-lg leading-relaxed text-ink-soft">{project.problem}</p>
        </CaseBlock>

        <CaseBlock label="Target user" title="Who it was for">
          <p className="text-lg leading-relaxed text-ink-soft">{project.targetUser}</p>
        </CaseBlock>

        <CaseBlock label="My role" title="What I owned">
          <p className="text-lg leading-relaxed text-ink-soft">{project.roleDetail}</p>
        </CaseBlock>

        <CaseBlock label="Process" title="How I worked through it">
          <ol className="space-y-6">
            {project.process.map((step, i) => (
              <li key={i} className="flex gap-4">
                <span className="font-mono text-sm text-green">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <p className="font-display text-lg font-extrabold text-ink">{step.title}</p>
                  <p className="mt-1 leading-relaxed text-muted">{step.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </CaseBlock>

        <CaseBlock label="Key decisions" title="The calls that mattered">
          <ul className="space-y-4">
            {project.keyDecisions.map((d, i) => (
              <li key={i} className="flex gap-3 text-lg leading-relaxed text-ink-soft">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-green" />
                {d}
              </li>
            ))}
          </ul>
        </CaseBlock>

        <CaseBlock label="Final result" title="Where it landed">
          <ul className="space-y-4">
            {project.result.map((r, i) => (
              <li key={i} className="flex gap-3 text-lg leading-relaxed text-ink-soft">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />
                {r}
              </li>
            ))}
          </ul>
        </CaseBlock>

        <CaseBlock label="What I learned" title="What I'd carry forward">
          <p className="text-lg leading-relaxed text-ink-soft">{project.learned}</p>
        </CaseBlock>
      </div>

      {/* Next project + CTA */}
      <div className="mx-auto mt-16 max-w-5xl px-5 sm:px-8">
        <Link
          href={`/work/${next.slug}`}
          className="group flex flex-col gap-2 rounded-[var(--radius-card)] border border-line-strong bg-paper-2 p-8 transition-colors hover:border-ink sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-green">Next case study</p>
            <p className="font-display mt-2 text-2xl font-extrabold tracking-tight text-ink">
              {next.title}
            </p>
          </div>
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-line-strong text-ink transition-all group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
            <ArrowRight className="h-5 w-5" />
          </span>
        </Link>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper transition-transform hover:-translate-y-0.5"
          >
            Get in touch
          </Link>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="link-underline inline-flex items-center gap-2 text-sm font-medium text-ink"
          >
            Connect on LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </article>
  );
}
