import { Link } from 'react-router-dom'
import type { IconType } from 'react-icons'
import {
  SiDocker,
  SiFastapi,
  SiFlutter,
  SiNestjs,
  SiPython,
  SiReact,
  SiSpringboot,
  SiTypescript,
} from 'react-icons/si'
import { skills } from '../data/skills'
import type { Skill } from '../types/portfolio'

const skillIcons: Record<string, { icon: IconType; color: string }> = {
  Flutter: { icon: SiFlutter, color: '#42A5F5' },
  React: { icon: SiReact, color: '#61DAFB' },
  TypeScript: { icon: SiTypescript, color: '#3178C6' },
  NestJS: { icon: SiNestjs, color: '#E0234E' },
  'Spring Boot': { icon: SiSpringboot, color: '#6DB33F' },
  FastAPI: { icon: SiFastapi, color: '#009688' },
  Python: { icon: SiPython, color: '#3776AB' },
  Docker: { icon: SiDocker, color: '#2496ED' },
}

function MySkills() {
  const mainSkills: Skill[] = skills.slice(0, 8)
  const additionalSkills: Skill[] = skills.slice(8)

  return (
    <section
      id="skills"
      className="scroll-mt-24 max-w-6xl mx-auto px-6 py-16 md:py-20"
    >
      {/* Section Header */}
      <div className="mb-10 space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-50">
            MY SKILLS
          </h2>
          <span className="inline-flex items-center rounded-full border border-lime-400/30 bg-lime-400/10 px-3 py-1 font-mono text-xs tracking-wider text-lime-400">
            01. STACK
          </span>
        </div>
        <p className="text-sm sm:text-base text-slate-400 max-w-2xl leading-relaxed">
          Core technologies I use to build mobile, full-stack, and AI
          applications.
        </p>
      </div>

      {/* Asymmetric Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column — Main 8 Skills */}
        <div className="lg:col-span-2 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {mainSkills.map((skill) => {
            const entry = skillIcons[skill.name]
            const Icon = entry?.icon

            return (
              <div
                key={skill.name}
                className="group rounded-2xl border border-white/10 bg-slate-900/70 p-6 flex flex-col items-center justify-center gap-3 hover:-translate-y-1 hover:border-lime-400/50 hover:shadow-[0_0_25px_rgba(163,230,53,0.12)] transition-all duration-200"
              >
                {Icon && (
                  <Icon
                    size={36}
                    style={{ color: entry.color }}
                    className="transition-transform duration-200 group-hover:scale-110"
                    aria-hidden="true"
                  />
                )}
                <span className="text-sm font-medium text-slate-200 text-center">
                  {skill.name}
                </span>
              </div>
            )
          })}
        </div>

        {/* Right Column — Impact Card */}
        <div className="lg:col-span-1">
          <div className="relative h-full rounded-2xl border border-lime-400/40 bg-slate-900/90 shadow-[0_0_40px_rgba(163,230,53,0.12)] p-8 flex flex-col items-center justify-center text-center gap-4 overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 left-1/2 -translate-x-1/2 h-36 w-36 rounded-full bg-[#A3E635]/15 blur-3xl"
            />

            <span className="relative text-6xl sm:text-7xl font-extrabold tracking-tight text-[#A3E635] leading-none">
              5
            </span>

            <span className="relative font-mono text-xs sm:text-sm font-semibold uppercase tracking-[0.25em] text-slate-100">
              INTERNSHIPS
            </span>

            <div className="relative w-24 border-t border-white/10 my-1" />

            <p className="relative text-sm text-slate-300 font-medium">
              AWS • NVIDIA • Hedera Certified
            </p>

            <Link
              to="/experience"
              className="relative mt-2 inline-flex items-center gap-1.5 rounded-full border border-lime-400/30 bg-lime-400/10 px-4 py-2 font-mono text-xs font-medium text-lime-400 transition-all duration-200 hover:border-lime-400/60 hover:bg-lime-400/20 hover:text-lime-300"
            >
              View Experience →
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Block — Additional Skills */}
      <div className="mt-6 rounded-2xl border border-white/10 bg-slate-900/50 p-6">
        <h3 className="font-mono text-xs uppercase tracking-widest text-slate-400 mb-4">
          ADDITIONAL SKILLS
        </h3>
        <div className="flex flex-wrap gap-2.5">
          {additionalSkills.map((skill) => (
            <span
              key={skill.name}
              className="rounded-full border border-white/10 bg-slate-900/80 px-3.5 py-1.5 font-mono text-xs text-slate-300 transition-colors duration-200 hover:border-lime-400/40 hover:text-lime-300"
            >
              {skill.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

export default MySkills
