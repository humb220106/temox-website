"use client";

import { useMemo, useState } from "react";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import ProjectCard from "./ProjectCard";

export default function ProjectFilter() {
  const [active, setActive] = useState<string>("all");

  const categories = useMemo(
    () => [{ slug: "all", name: "All projects" }, ...services.map((s) => ({ slug: s.slug, name: s.name }))],
    []
  );

  const filtered = active === "all" ? projects : projects.filter((p) => p.category === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2.5">
        {categories.map((cat) => {
          const isActive = active === cat.slug;
          return (
            <button
              key={cat.slug}
              type="button"
              onClick={() => setActive(cat.slug)}
              className={`border px-4 py-2 text-[13px] font-medium transition-colors ${
                isActive
                  ? "border-navy bg-navy text-white"
                  : "border-line bg-white text-ink-soft hover:border-navy/40 hover:text-navy"
              }`}
            >
              {cat.name}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="mt-8 text-sm text-ink-soft">No projects in this category yet.</p>
      ) : null}
    </div>
  );
}
