"use client";

import { useState } from "react";
import ProjectCard from "@/components/ProjectCard";

export default function ProjectList({ projects }) {
  // selected remembers which category button is active
  const [selected, setSelected] = useState("All");

  // "All" plus each unique category found in the data
  const categories = ["All", ...new Set(projects.map((p) => p.category))];

  const visibleProjects =
    selected === "All"
      ? projects
      : projects.filter((project) => project.category === selected);

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelected(category)}
            className={`rounded-full px-4 py-1.5 text-sm transition ${
              selected === category
                ? "bg-blue-600 text-white"
                : "border border-gray-500/40 hover:bg-gray-500/10"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project) => (
          <ProjectCard
            key={project.id}
            title={project.title}
            description={project.description}
            techStack={project.techStack}
            githubUrl={project.githubUrl}
            liveUrl={project.liveUrl}
          />
        ))}
      </div>
    </div>
  );
}