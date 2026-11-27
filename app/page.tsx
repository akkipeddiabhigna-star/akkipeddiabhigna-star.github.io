import Link from "next/link";
import { Sidebar } from "@/components/sidebar";
import { ProjectTile } from "@/components/project-tile";
import { ArrowUpRight } from "@/components/icons";
import { featuredProjects } from "@/content/projects";

const tints = ["green", "neutral", "blue"] as const;

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-28 sm:px-8 lg:pt-32">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-8">
        <Sidebar />

        <div className="grid flex-1 grid-cols-1 gap-5 sm:grid-cols-2">
          {featuredProjects.map((project, i) => (
            <ProjectTile key={project.slug} project={project} tint={tints[i % tints.length]} />
          ))}

          <Link
            href="/work"
            className="group flex items-center justify-between rounded-2xl bg-ink p-6 text-paper transition-transform duration-300 hover:-translate-y-1 sm:col-span-2"
          >
            <span className="font-display text-xl font-extrabold">View all projects</span>
            <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
