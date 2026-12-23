"use client";

import { projectsData } from "@/utils/data/projects-data";
import { useMemo, useState } from "react";
import { FiArrowDown, FiArrowUp } from "react-icons/fi";
import SectionHeading from "../../helper/section-heading";
import ProjectCard from "./project-card";

const FEATURED_COUNT = 7;
const CATEGORIES = ["All", "Web apps", "Mobile", "Security", "Blockchain", "Tools"];

const Projects = () => {
  const [showAll, setShowAll] = useState(false);
  const [category, setCategory] = useState("All");

  const liveCount = projectsData.filter((p) => p.live || p.playstore || p.appstore).length;

  const list = useMemo(() => {
    const filtered = category === "All" ? projectsData : projectsData.filter((p) => p.category === category);
    if (category !== "All" || showAll) return filtered;
    return filtered.filter((p) => p.featured).slice(0, FEATURED_COUNT);
  }, [category, showAll]);

  const canToggle = category === "All" && projectsData.length > FEATURED_COUNT;

  return (
    <section id="projects" className="section border-t border-line">
      <div className="container-x">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="04"
            eyebrow="Projects"
            title="Selected work."
            lead="Every project ships with source code and a working live demo. Click any preview to open it."
          />
          <div className="grid grid-cols-3 gap-6 lg:text-right">
            <Stat value={projectsData.length} label="projects" />
            <Stat value={liveCount} label="live" />
            <Stat value="2023+" label="since" />
          </div>
        </div>

        {/* Filters */}
        <div className="mt-12 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
          {CATEGORIES.map((c) => {
            const active = c === category;
            return (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(c)}
                className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors duration-300 ${
                  active ? "border-fg bg-fg text-bg" : "border-line text-fg/80 hover:border-fg"
                }`}
              >
                {c}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {list.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              large={i === 0 && category === "All" && project.size === "large"}
            />
          ))}
        </div>

        {list.length === 0 && (
          <p className="mt-10 text-center text-sm text-muted">No projects in this category yet.</p>
        )}

        {canToggle && (
          <div className="mt-12 flex justify-center">
            <button type="button" onClick={() => setShowAll((v) => !v)} className="btn btn-outline group">
              {showAll ? "Show featured only" : `View all ${projectsData.length} projects`}
              {showAll ? (
                <FiArrowUp className="transition-transform duration-300 group-hover:-translate-y-0.5" />
              ) : (
                <FiArrowDown className="transition-transform duration-300 group-hover:translate-y-0.5" />
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

const Stat = ({ value, label }) => (
  <div>
    <p className="font-display text-3xl font-semibold leading-none tracking-tight sm:text-4xl">{value}</p>
    <p className="mt-2 text-[11px] uppercase tracking-[0.2em] text-muted">{label}</p>
  </div>
);

export default Projects;
