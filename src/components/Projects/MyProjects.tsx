import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Cpu,
  FolderGit2,
  Layers,
  Smartphone,
  X,
} from "lucide-react";
import { SiGithub } from "react-icons/si";
import { projects } from "../../data/projects";
import type { Project } from "../../types/portfolio";
import ProjectCard from "./ProjectCard";

type FilterCategory = "All" | Project["category"];

const categories: FilterCategory[] = ["All", "Full-Stack", "IA", "Mobile"];

const categoryIcons: Record<Project["category"], typeof Layers> = {
  "Full-Stack": Layers,
  IA: Cpu,
  Mobile: Smartphone,
};

function MyProjects() {
  const [selectedCategory, setSelectedCategory] =
    useState<FilterCategory>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  const formattedCount = String(filteredProjects.length).padStart(2, "0");
  const ModalCategoryIcon = selectedProject
    ? categoryIcons[selectedProject.category]
    : null;

  return (
    <section
      id="projects"
      className="scroll-mt-24 max-w-6xl mx-auto px-6 py-16 md:py-24 relative"
    >
      {/* Editorial Header + Segmented Filter Bar */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14">
        <div className="space-y-3">
          <span className="inline-flex items-center rounded-full border border-lime-400/30 bg-lime-400/10 px-3.5 py-1 font-mono text-xs tracking-wider text-lime-400">
            02. SELECTED WORK
          </span>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-50 flex items-baseline gap-3">
            <span>MY PROJECTS</span>
            <span className="font-mono text-lg sm:text-xl font-semibold text-[#A3E635]">
              ({formattedCount})
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-400 max-w-xl leading-relaxed">
            Production-ready mobile, full-stack, and AI systems I&apos;ve
            architected and shipped.
          </p>
        </div>

        {/* Floating Pill Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="inline-flex flex-wrap items-center gap-1 rounded-full border border-white/10 bg-[#0D1320]/90 p-1.5 backdrop-blur-md w-fit"
        >
          {categories.map((category) => {
            const isActive = selectedCategory === category;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-1.5 font-mono text-xs transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-[#A3E635] text-slate-950 font-semibold shadow-[0_0_20px_rgba(163,230,53,0.35)]"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bento Spotlight Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            featured={selectedCategory === "All" && index === 0}
            onSelect={setSelectedProject}
          />
        ))}
      </div>

      {/* Project Details Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-2xl w-full rounded-3xl border border-white/15 bg-[#0D1320] p-7 md:p-8 shadow-[0_0_60px_rgba(163,230,53,0.12)] overflow-hidden"
          >
            {/* Subtle top glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full bg-[#A3E635]/15 blur-3xl"
            />

            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="absolute top-6 right-6 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-400 transition-colors hover:border-white/25 hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            {/* Category & Slug */}
            <div className="relative flex flex-wrap items-center gap-2.5 pr-12">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-lime-400/30 bg-lime-400/10 px-3 py-1 font-mono text-xs text-[#A3E635]">
                {ModalCategoryIcon && (
                  <ModalCategoryIcon className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {selectedProject.category}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-slate-400">
                <FolderGit2 className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                {selectedProject.id}
              </span>
            </div>

            {/* Full Title */}
            <h2
              id="project-modal-title"
              className="relative mt-5 text-2xl sm:text-3xl font-bold tracking-tight text-slate-50"
            >
              {selectedProject.title}
            </h2>

            {/* Full Untruncated Description */}
            <p className="relative mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
              {selectedProject.description}
            </p>

            {/* All Stack Tags */}
            <div className="relative mt-6">
              <p className="font-mono text-[11px] uppercase tracking-widest text-slate-500 mb-3">
                TECH STACK
              </p>
              <div className="flex flex-wrap gap-2">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Modal Footer Actions */}
            <div className="relative mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
              {selectedProject.githubLink ? (
                <a
                  href={selectedProject.githubLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#A3E635] px-5 py-2.5 text-sm font-semibold text-slate-950 transition-all duration-200 hover:bg-lime-300 hover:shadow-[0_0_25px_rgba(163,230,53,0.35)]"
                >
                  <SiGithub className="h-4 w-4" aria-hidden="true" />
                  <span>View Source on GitHub</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <span className="font-mono text-xs text-slate-500">
                  Private repository
                </span>
              )}

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 font-mono text-xs text-slate-300 transition-colors hover:border-white/25 hover:text-white cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default MyProjects;
