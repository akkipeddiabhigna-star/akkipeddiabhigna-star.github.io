import { projects } from "@/content/projects";
import { SectionHeading } from "@/components/section-heading";
import { ProjectCard } from "@/components/project-card";

export function Work() {
  return (
    <section id="work" className="scroll-mt-24 border-t border-line bg-paper-2">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          index="02"
          eyebrow="Selected work"
          title="Six times data changed the call"
          intro="Every one of these started as a business question and ended as a decision someone could defend. Open any project for the full story — the problem, the process, the calls I made, and what I'd carry forward."
        />

        <div className="mt-12">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
          <div className="border-t border-line-strong" />
        </div>

        <p className="mt-8 font-mono text-xs text-faint">
          Every number on this page comes from the work itself.
        </p>
      </div>
    </section>
  );
}
