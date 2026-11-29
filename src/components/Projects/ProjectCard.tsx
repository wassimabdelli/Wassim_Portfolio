import {
  ArrowUpRight,
  Cpu,
  FolderGit2,
  Layers,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { SiGithub } from "react-icons/si";
import type { Project } from "../../types/portfolio";

interface ProjectCardProps {
  project: Project;
  index: number;
  featured?: boolean;
  onSelect: (project: Project) => void;
}

const categoryConfig: Record<
  Project["category"],
  { icon: typeof Layers; accent: string }
> = {
  "Full-Stack": { icon: Layers, accent: "text-[#A3E635]" },
  IA: { icon: Cpu, accent: "text-[#A3E635]" },
  Mobile: { icon: Smartphone, accent: "text-[#A3E635]" },
};

function ProjectCard({
  project,
  index,
  featured = false,
  onSelect,
}: ProjectCardProps) {
  const { icon: CategoryIcon } = categoryConfig[project.category];
  const formattedIndex = String(index + 1).padStart(2, "0");
  const visibleStack = featured ? project.stack : project.stack.slice(0, 4);
  const remainingCount = project.stack.length - visibleStack.length;

  const visualBanner = (
    <div
      className={`relative overflow-hidden bg-[#090D16] ${
        featured
          ? "min-h-[240px] lg:min-h-full lg:col-span-5 border-b lg:border-b-0 lg:border-r border-white/10"
          : "h-44 border-b border-white/10"
      }`}
    >
      {project.image ? (
        <img
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="relative flex h-full w-full flex-col justify-between p-5">
          {/* Subtle architectural grid background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.18]"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />

          {/* Ambient lime radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#A3E635]/15 blur-3xl transition-opacity duration-300 group-hover:bg-[#A3E635]/25"
          />

          {/* Mini window top chrome */}
          <div className="relative flex items-center justify-between">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-white/15" />
              <span className="h-2 w-2 rounded-full bg-white/10" />
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0D1320]/80 px-2.5 py-0.5 font-mono text-[11px] text-slate-400">
              <FolderGit2 className="h-3 w-3 text-[#A3E635]" aria-hidden="true" />
              {project.id}
            </span>
          </div>

          {/* Centerpiece category icon emblem */}
          <div className="relative my-auto flex items-center justify-center py-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-lime-400/25 bg-[#0D1320]/90 text-[#A3E635] shadow-[0_0_30px_rgba(163,230,53,0.15)] transition-transform duration-300 group-hover:scale-110 group-hover:border-lime-400/50">
              <CategoryIcon className="h-6 w-6" aria-hidden="true" />
            </div>
          </div>

          {/* Bottom index watermark */}
          <div className="relative flex items-center justify-between font-mono text-[11px] text-slate-500">
            <span>{project.stack[0]}</span>
            <span className="text-white/25 group-hover:text-[#A3E635]/70 transition-colors">
              #{formattedIndex}
            </span>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <article
      onClick={() => onSelect(project)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(project);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`View details for ${project.title}`}
      className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0D1320]/75 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-lime-400/50 hover:shadow-[0_0_35px_rgba(163,230,53,0.12)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A3E635]/60 cursor-pointer ${
        featured
          ? "md:col-span-2 lg:col-span-3 grid grid-cols-1 lg:grid-cols-12"
          : "flex flex-col"
      }`}
    >
      {/* Subtle hover radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -right-16 h-44 w-44 rounded-full bg-[#A3E635]/15 blur-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      {visualBanner}

      {/* Card Content */}
      <div
        className={`relative flex flex-1 flex-col justify-between ${
          featured ? "lg:col-span-7 p-6 md:p-8" : "p-6"
        }`}
      >
        <div>
          {/* Top badges */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              {featured && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-lime-400/40 bg-lime-400/15 px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-[#A3E635]">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  FEATURED PROJECT
                </span>
              )}
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] text-slate-300">
                <CategoryIcon
                  className="h-3 w-3 text-[#A3E635]"
                  aria-hidden="true"
                />
                {project.category}
              </span>
            </div>

            <span className="font-mono text-xs text-slate-500">
              {formattedIndex}
            </span>
          </div>

          {/* Title */}
          <h3
            className={`mt-4 font-bold tracking-tight text-slate-50 transition-colors group-hover:text-white ${
              featured ? "text-2xl md:text-3xl" : "text-xl"
            }`}
          >
            {project.title}
          </h3>

          {/* Description */}
          <p
            className={`mt-3 text-slate-400 leading-relaxed ${
              featured ? "text-sm md:text-base line-clamp-4" : "text-sm line-clamp-3"
            }`}
          >
            {project.description}
          </p>

          {/* Tech Stack */}
          <div className="mt-5 flex flex-wrap gap-2">
            {visibleStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-xs text-slate-300 transition-colors group-hover:border-white/20"
              >
                {tech}
              </span>
            ))}
            {remainingCount > 0 && (
              <span className="rounded-full border border-lime-400/25 bg-lime-400/10 px-2.5 py-1 font-mono text-xs text-[#A3E635]">
                +{remainingCount}
              </span>
            )}
          </div>
        </div>

        {/* Action Footer */}
        <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(project);
            }}
            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-slate-200 transition-colors hover:text-[#A3E635] cursor-pointer"
          >
            <span>Details</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>

          {project.githubLink && (
            <a
              href={project.githubLink}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              aria-label={`View ${project.title} source on GitHub`}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-xs text-slate-300 transition-all hover:border-lime-400/40 hover:bg-lime-400/10 hover:text-[#A3E635]"
            >
              <SiGithub className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
