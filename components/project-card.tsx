import Link from "next/link";
import type { Project } from "@/content/projects";
import { ArrowUpRight } from "@/components/icons";

type Props = {
  project: Project;
  index: number;
};

/**
 * Editorial row: an oversized index numeral, category chip, and a headline that
 * shifts on hover. The whole row is one link with a clear, physical hover state.
 */
export function ProjectCard({ project, index }: Props) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="group relative block border-t border-line-strong py-7 transition-colors duration-300 sm:py-9"
    >
      {/* Hover wash that bleeds in from the left */}
      <span className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-paper transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:scale-x-100" />

      <div className="relative grid grid-cols-1 gap-5 sm:grid-cols-12 sm:items-center">
        <div className="flex items-center gap-4 sm:col-span-1">
          <span className="font-display font-black-display text-3xl leading-none text-line-strong transition-colors duration-300 group-hover:text-green sm:text-4xl">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <div className="sm:col-span-7">
          <span className="inline-block rounded-full border border-line-strong px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-ink-soft">
            {project.category}
          </span>
          <h3 className="font-display font-extrabold mt-3 text-2xl leading-[1.03] tracking-[-0.02em] text-ink transition-transform duration-300 group-hover:translate-x-1 sm:text-[2.15rem]">
            {project.title}
          </h3>
          <p className="mt-2.5 max-w-xl text-[0.95rem] leading-relaxed text-muted">{project.summary}</p>
        </div>

        <div className="sm:col-span-3">
          <ul className="flex flex-wrap gap-x-3 gap-y-1.5">
            {project.tech.slice(0, 4).map((t) => (
              <li key={t} className="font-mono text-xs text-ink-soft">
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="hidden sm:col-span-1 sm:flex sm:justify-end">
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line-strong text-ink transition-all duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
            <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
