import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";
import { ArrowUpRight } from "@/components/icons";

type Tint = "green" | "blue" | "neutral";

type Props = {
  project: Project;
  tint?: Tint;
};

const tintClass: Record<Tint, string> = {
  green: "bg-green/10",
  blue: "bg-blue-deep/10",
  neutral: "bg-cloud-2",
};

/**
 * Bento-grid card for the homepage. Projects with a screenshot show it;
 * projects without one show their headline metric instead, so the empty
 * slot still reads as a highlight rather than a placeholder.
 */
export function ProjectTile({ project, tint = "neutral" }: Props) {
  const topMetric = project.metrics[0];

  return (
    <Link
      href={`/work/${project.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl bg-cloud transition-transform duration-300 hover:-translate-y-1"
    >
      <div
        className={`relative flex aspect-[4/3] items-center justify-center overflow-hidden ${
          project.image ? "" : tintClass[tint]
        }`}
      >
        {project.image ? (
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            className="object-cover"
            sizes="(min-width: 640px) 50vw, 100vw"
          />
        ) : (
          <div className="px-6 text-center">
            <p className="font-display font-black-display text-3xl text-ink">{topMetric.value}</p>
            <p className="mt-2 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-ink-soft">
              {topMetric.label}
            </p>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between gap-3 p-5">
        <div>
          <p className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-faint">{project.category}</p>
          <p className="mt-1 text-[0.95rem] font-medium leading-snug text-ink">{project.tagline}</p>
        </div>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-ink transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}
