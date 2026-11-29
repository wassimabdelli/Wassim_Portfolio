import { Briefcase, Calendar } from "lucide-react";
import type { Experience } from "../../types/portfolio";

interface ExperienceCardProps {
  experience: Experience;
  isLatest?: boolean;
  align?: "left" | "right";
  stepNumber?: string;
}

function ExperienceCard({
  experience,
  isLatest = false,
  align = "left",
  stepNumber,
}: ExperienceCardProps) {
  return (
    <article
      data-align={align}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/75 p-6 md:p-7 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-lime-400/50 hover:shadow-[0_0_35px_rgba(163,230,53,0.12)]"
    >
      {/* Subtle top-right radial glow on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full bg-[#A3E635]/15 blur-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Discreet watermark step number */}
      {stepNumber && (
        <span
          aria-hidden="true"
          className="pointer-events-none select-none absolute top-4 right-5 font-mono text-4xl font-bold tracking-tighter text-white/[0.05] transition-colors duration-300 group-hover:text-[#A3E635]/15"
        >
          {stepNumber}
        </span>
      )}

      {/* Header */}
      <div className="relative">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-lime-400/30 bg-lime-400/10 px-3 py-1 font-mono text-xs text-lime-300">
            <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {experience.year}
          </span>

          {isLatest && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-lime-400/40 bg-lime-400/15 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-lime-300">
              <span className="h-1.5 w-1.5 rounded-full bg-[#A3E635] animate-pulse" />
              LATEST
            </span>
          )}
        </div>

        <h3 className="mt-3.5 pr-10 text-lg md:text-xl font-bold tracking-tight text-slate-50">
          {experience.role}
        </h3>

        <h4 className="mt-1.5 inline-flex items-center gap-1.5 text-sm md:text-base font-medium text-[#A3E635]">
          <Briefcase className="h-4 w-4 shrink-0 opacity-80" aria-hidden="true" />
          <span>{experience.company}</span>
        </h4>
      </div>

      {/* Description */}
      <p className="relative mt-3.5 text-sm text-slate-400 leading-relaxed">
        {experience.description}
      </p>

      {/* Tech stack */}
      <div className="relative mt-5 flex flex-wrap gap-2">
        {experience.stack.map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-slate-300 transition-colors duration-200 group-hover:border-white/20"
          >
            {tech}
          </span>
        ))}
      </div>
    </article>
  );
}

export default ExperienceCard;