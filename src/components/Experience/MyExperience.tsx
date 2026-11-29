import { Award, GraduationCap } from "lucide-react";
import { experiences } from "../../data/experiences";
import ExperienceCard from "./ExperienceCard";

const featuredCertifications = [
  {
    title: "AWS Academy Graduate – Cloud Foundations",
    issuer: "AWS Academy",
    date: "Oct. 2026",
  },
  {
    title: "Generative AI with Diffusion Models",
    issuer: "NVIDIA",
    date: "2026",
  },
];

const hederaCertifications = [
  {
    title: "Hedera Certified Developer Associate (HCDA)",
    issuer: "The Hashgraph Association",
    date: "Oct. 2026",
  },
  {
    title: "Hedera Certified Foundation (HCF)",
    issuer: "The Hashgraph Association",
    date: "Oct. 2026",
  },
  {
    title: "Hedera Business Foundation (HBF)",
    issuer: "The Hashgraph Association",
    date: "Oct. 2026",
  },
];

function MyExperience() {
  return (
    <section
      id="experience"
      className="scroll-mt-24 max-w-6xl mx-auto px-6 py-16 md:py-24"
    >
      {/* Centered Section Header */}
      <div className="mb-16 md:mb-20 flex flex-col items-center text-center space-y-4">
        <span className="inline-flex items-center rounded-full border border-lime-400/30 bg-lime-400/10 px-3.5 py-1 font-mono text-xs tracking-wider text-lime-400">
          03. JOURNEY
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-50">
          MY EXPERIENCE
        </h1>
        <p className="text-sm sm:text-base text-slate-400 max-w-xl leading-relaxed">
          5 internships across mobile, full-stack, and AI engineering.
        </p>
      </div>

      {/* Centered Zig-Zag Timeline */}
      <div className="relative">
        {/* Desktop center vertical line */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-gradient-to-b from-[#A3E635]/70 via-white/15 to-transparent"
        />

        {/* Mobile left vertical line */}
        <div
          aria-hidden="true"
          className="md:hidden absolute left-3 top-0 bottom-0 w-px bg-gradient-to-b from-[#A3E635]/70 via-white/15 to-transparent"
        />

        <div className="space-y-8 md:space-y-12">
          {experiences.map((exp, index) => {
            const isEven = index % 2 === 0;
            const isLatest = index === 0;
            const stepNumber = String(index + 1).padStart(2, "0");

            return (
              <div
                key={exp.id}
                className="group relative grid grid-cols-1 md:grid-cols-2 items-center gap-8 md:gap-16 pl-10 md:pl-0"
              >
                {/* Mobile timeline node */}
                <span
                  aria-hidden="true"
                  className="md:hidden absolute left-3 top-7 -translate-x-1/2 flex items-center justify-center"
                >
                  {isLatest && (
                    <span className="absolute h-6 w-6 rounded-full bg-[#A3E635]/40 animate-ping" />
                  )}
                  <span className="relative h-3.5 w-3.5 rounded-full bg-[#A3E635] ring-4 ring-[#090D16] shadow-[0_0_14px_rgba(163,230,53,0.7)]" />
                </span>

                {/* Desktop center node + horizontal connector */}
                <div
                  aria-hidden="true"
                  className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 items-center justify-center"
                >
                  <span
                    className={`absolute top-1/2 -translate-y-1/2 w-8 h-px bg-white/15 transition-colors duration-300 group-hover:bg-[#A3E635]/40 ${
                      isEven ? "right-1/2" : "left-1/2"
                    }`}
                  />
                  {isLatest && (
                    <span className="absolute h-7 w-7 rounded-full bg-[#A3E635]/35 animate-ping" />
                  )}
                  <span className="relative h-4 w-4 rounded-full bg-[#A3E635] ring-4 ring-[#090D16] shadow-[0_0_16px_rgba(163,230,53,0.7)]" />
                </div>

                {/* Left Column */}
                {isEven ? (
                  <div>
                    <ExperienceCard
                      experience={exp}
                      isLatest={isLatest}
                      align="left"
                      stepNumber={stepNumber}
                    />
                  </div>
                ) : (
                  <div className="hidden md:flex flex-col items-end justify-center text-right pr-2">
                    <span className="text-5xl lg:text-6xl font-mono font-bold tracking-tight text-white/10 group-hover:text-[#A3E635]/30 transition-colors duration-300 select-none leading-none">
                      {exp.year}
                    </span>
                    <span className="mt-2 font-mono text-xs uppercase tracking-[0.2em] text-[#A3E635]/80">
                      {exp.company}
                    </span>
                  </div>
                )}

                {/* Right Column */}
                {isEven ? (
                  <div className="hidden md:flex flex-col items-start justify-center text-left pl-2">
                    <span className="text-5xl lg:text-6xl font-mono font-bold tracking-tight text-white/10 group-hover:text-[#A3E635]/30 transition-colors duration-300 select-none leading-none">
                      {exp.year}
                    </span>
                    <span className="mt-2 font-mono text-xs uppercase tracking-[0.2em] text-[#A3E635]/80">
                      {exp.company}
                    </span>
                  </div>
                ) : (
                  <div>
                    <ExperienceCard
                      experience={exp}
                      isLatest={isLatest}
                      align="right"
                      stepNumber={stepNumber}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Certifications & Licenses — 6-Column Bento Grid */}
      <div className="mt-20 md:mt-24">
        <div className="mb-8 flex items-center justify-center md:justify-start gap-2.5">
          <Award className="h-5 w-5 text-[#A3E635] shrink-0" aria-hidden="true" />
          <h2 className="font-mono text-xs sm:text-sm font-semibold uppercase tracking-widest text-slate-200">
            CERTIFICATIONS &amp; LICENSES
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
          {/* Top Row — 2 Featured Cards */}
          {featuredCertifications.map((cert) => (
            <div
              key={cert.title}
              className="group relative overflow-hidden md:col-span-3 rounded-2xl border border-lime-400/25 bg-gradient-to-br from-lime-400/[0.07] via-slate-900/75 to-slate-900/75 p-6 backdrop-blur-md flex flex-col justify-between gap-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-lime-400/50 hover:shadow-[0_0_30px_rgba(163,230,53,0.12)]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full bg-[#A3E635]/15 blur-2xl opacity-50 transition-opacity duration-300 group-hover:opacity-100"
              />
              <div className="relative flex items-start gap-3.5">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-lime-400/30 bg-lime-400/15 text-[#A3E635]">
                  <Award className="h-4.5 w-4.5" aria-hidden="true" />
                </div>
                <h3 className="text-base font-semibold text-slate-50 leading-snug">
                  {cert.title}
                </h3>
              </div>

              <p className="relative font-mono text-xs text-slate-300">
                {cert.issuer} <span className="text-[#A3E635]">•</span> {cert.date}
              </p>
            </div>
          ))}

          {/* Bottom Row — 3 Hedera Cards */}
          {hederaCertifications.map((cert) => (
            <div
              key={cert.title}
              className="group md:col-span-2 rounded-2xl border border-white/10 bg-slate-900/70 p-5 backdrop-blur-md flex flex-col justify-between gap-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-lime-400/40 hover:shadow-[0_0_25px_rgba(163,230,53,0.1)]"
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-lime-400/20 bg-lime-400/10 text-[#A3E635]">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="text-sm font-semibold text-slate-100 leading-snug group-hover:text-white transition-colors">
                  {cert.title}
                </h3>
              </div>

              <p className="font-mono text-xs text-slate-400">
                {cert.issuer} <span className="text-lime-400/70">•</span> {cert.date}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default MyExperience;