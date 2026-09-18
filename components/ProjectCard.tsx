import type { Project } from "@/data/projects";
import FieldFrame from "./FieldFrame";
import { serviceIcons } from "./Icons";

export default function ProjectCard({ project }: { project: Project }) {
  const Icon = serviceIcons[project.category];

  return (
    <article className="border border-line bg-white">
      <FieldFrame
        label={`Project photo — ${project.categoryLabel}`}
        icon={<Icon className="h-7 w-7" />}
        aspect="aspect-[4/3]"
      />
      <div className="p-5">
        <span className="inline-block border border-cyan/30 bg-cyan/5 px-2.5 py-1 text-[11px] font-semibold text-cyan-deep">
          {project.categoryLabel}
        </span>
        <h3 className="mt-3 font-display text-base font-semibold text-navy">
          {project.title}
        </h3>
        <p className="mt-1.5 text-[13px] font-medium text-ink-soft">
          {project.location}
        </p>
        <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">
          {project.description}
        </p>
      </div>
    </article>
  );
}
