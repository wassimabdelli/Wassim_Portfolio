import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Terminal } from 'lucide-react'
import myPhoto from '../assets/Profil_linkedIn.png'

function HeroSection() {
  const [activeTab, setActiveTab] = useState<'code' | 'bio'>('code')

  const codeLineCount = 10
  const bioLineCount = 8

  return (
    <section
      id="about"
      className="max-w-7xl mx-auto px-6 py-12 md:py-20 relative"
    >
      <div className="flex items-center gap-8 xl:gap-12">
        {/* Left Vertical Editorial Rail */}
        <aside
          aria-hidden="true"
          className="hidden lg:flex flex-col items-center gap-5 shrink-0 select-none"
        >
          <span className="text-5xl font-semibold text-white/20 font-mono leading-none">
            01
          </span>
          <div className="w-px h-16 bg-gradient-to-b from-[#A3E635] to-white/10" />
          <span className="[writing-mode:vertical-rl] rotate-180 font-mono text-[11px] tracking-[0.35em] text-slate-500 uppercase">
            INTRODUCE
          </span>
        </aside>

        {/* Central 2-Column Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12 flex-1">
          {/* Left Column */}
          <div className="lg:col-span-7 flex flex-col items-start gap-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-lime-400/30 bg-lime-400/10 px-3.5 py-1.5 font-mono text-xs tracking-wider text-lime-400">
              <span className="h-2 w-2 rounded-full bg-lime-400 animate-pulse" />
              MOBILE, FULL-STACK &amp; AI ENGINEER
            </span>

            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-50 leading-tight">
                Hi, I&apos;m <span className="text-[#A3E635]">Wassim</span>
              </h1>
              <div className="w-14 h-0.5 bg-[#A3E635] rounded-full" />
            </div>

            {/* Interactive VS Code Window */}
            <div className="w-full rounded-2xl border border-white/10 bg-[#0D1320]/90 backdrop-blur-md shadow-2xl overflow-hidden">
              {/* Top Bar */}
              <div className="bg-[#111827] border-b border-white/10 px-4 py-2.5 flex items-center justify-between gap-4">
                {/* macOS Window Dots */}
                <div className="flex items-center gap-2 shrink-0" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                </div>

                {/* Clickable Tabs */}
                <div
                  role="tablist"
                  aria-label="Profile editor tabs"
                  className="flex items-center gap-1 -my-2.5"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'code'}
                    onClick={() => setActiveTab('code')}
                    className={`px-3.5 py-2.5 font-mono text-xs border-t-2 transition-colors cursor-pointer ${
                      activeTab === 'code'
                        ? 'border-[#A3E635] bg-[#0D1320] text-slate-100'
                        : 'border-transparent text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    wassim.ts
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'bio'}
                    onClick={() => setActiveTab('bio')}
                    className={`px-3.5 py-2.5 font-mono text-xs border-t-2 transition-colors cursor-pointer ${
                      activeTab === 'bio'
                        ? 'border-[#A3E635] bg-[#0D1320] text-slate-100'
                        : 'border-transparent text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    about.md
                  </button>
                </div>

                {/* Subtle language indicator */}
                <div className="hidden sm:flex items-center gap-1.5 font-mono text-[11px] text-slate-500 shrink-0">
                  <Terminal className="h-3.5 w-3.5 text-[#A3E635]/70" aria-hidden="true" />
                  <span>{activeTab === 'code' ? 'TS' : 'MD'}</span>
                </div>
              </div>

              {/* Editor Body */}
              <div className="p-5 font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto">
                {activeTab === 'code' ? (
                  <div className="flex gap-4">
                    {/* Line numbers */}
                    <div
                      aria-hidden="true"
                      className="flex flex-col text-right text-slate-600 select-none shrink-0"
                    >
                      {Array.from({ length: codeLineCount }, (_, i) => (
                        <span key={i + 1}>{i + 1}</span>
                      ))}
                    </div>

                    {/* TypeScript Object */}
                    <pre className="m-0 text-slate-300 whitespace-pre">
                      <code>
                        <span className="text-slate-500">{'// Profile configuration'}</span>
                        {'\n'}
                        <span className="text-slate-400">const</span>{' '}
                        <span className="text-white">engineer</span>{' '}
                        <span className="text-slate-400">=</span> {'{'}
                        {'\n'}
                        {'  '}
                        <span className="text-slate-300">name</span>:{' '}
                        <span className="text-[#A3E635]">&quot;Wassim Abdelli&quot;</span>,
                        {'\n'}
                        {'  '}
                        <span className="text-slate-300">role</span>:{' '}
                        <span className="text-[#A3E635]">
                          &quot;Mobile, Full-Stack &amp; AI Engineer&quot;
                        </span>
                        ,{'\n'}
                        {'  '}
                        <span className="text-slate-300">mobile</span>: [
                        <span className="text-[#A3E635]">&quot;Flutter&quot;</span>,{' '}
                        <span className="text-[#A3E635]">&quot;SwiftUI&quot;</span>,{' '}
                        <span className="text-[#A3E635]">&quot;Jetpack Compose&quot;</span>],
                        {'\n'}
                        {'  '}
                        <span className="text-slate-300">backend</span>: [
                        <span className="text-[#A3E635]">&quot;NestJS&quot;</span>,{' '}
                        <span className="text-[#A3E635]">&quot;Spring Boot&quot;</span>,{' '}
                        <span className="text-[#A3E635]">&quot;FastAPI&quot;</span>],
                        {'\n'}
                        {'  '}
                        <span className="text-slate-300">aiFocus</span>:{' '}
                        <span className="text-[#A3E635]">
                          &quot;Practical AI features — impact over hype&quot;
                        </span>
                        ,{'\n'}
                        {'  '}
                        <span className="text-slate-300">building</span>: [
                        <span className="text-[#A3E635]">&quot;KinderFlow&quot;</span>,{' '}
                        <span className="text-[#A3E635]">&quot;IdeaSpark&quot;</span>,{' '}
                        <span className="text-[#A3E635]">&quot;PeakyPlay&quot;</span>],
                        {'\n'}
                        {'  '}
                        <span className="text-slate-300">openTo</span>:{' '}
                        <span className="text-[#A3E635]">
                          &quot;Collaborations &amp; challenging products&quot;
                        </span>
                        ,{'\n'}
                        {'}'};
                      </code>
                    </pre>
                  </div>
                ) : (
                  <div className="flex gap-4">
                    {/* Line numbers */}
                    <div
                      aria-hidden="true"
                      className="flex flex-col text-right text-slate-600 select-none shrink-0"
                    >
                      {Array.from({ length: bioLineCount }, (_, i) => (
                        <span key={i + 1}>{i + 1}</span>
                      ))}
                    </div>

                    {/* Markdown Bio */}
                    <div className="space-y-1.5 text-slate-300">
                      <p className="text-white font-semibold">
                        <span className="text-[#A3E635]">#</span> Wassim Abdelli
                      </p>
                      <p className="text-slate-400">
                        Software engineering student &amp; builder focused on high-performance{' '}
                        <span className="text-[#A3E635]">mobile</span>,{' '}
                        <span className="text-[#A3E635]">full-stack</span>, and{' '}
                        <span className="text-[#A3E635]">AI-powered</span> applications.
                      </p>
                      <p className="text-slate-500 pt-1">{'<!-- Highlights -->'}</p>
                      <p>
                        <span className="text-[#A3E635]">-</span> 5 internships across mobile,
                        full-stack, and AI engineering
                      </p>
                      <p>
                        <span className="text-[#A3E635]">-</span> Certified across AWS, NVIDIA
                        Generative AI, and Hedera
                      </p>
                      <p>
                        <span className="text-[#A3E635]">-</span> Driven by clean architecture,
                        real user impact, and polished UX
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                to="/projects"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#A3E635] px-6 py-3 text-sm font-semibold text-slate-950 transition-all duration-200 hover:bg-lime-300 hover:shadow-[0_0_25px_rgba(163,230,53,0.35)]"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <a
                href="https://github.com/wassimabdelli"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-slate-900/80 px-6 py-3 text-sm font-semibold text-slate-100 transition-all duration-200 hover:border-white/30 hover:bg-slate-800/80"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4 w-4"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
                  />
                </svg>
                GitHub
              </a>
            </div>
          </div>

          {/* Right Column — Editorial Blended Portrait */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-sm lg:max-w-md">
              {/* Ambient lime glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-3xl bg-lime-400/15 blur-3xl opacity-60"
              />

              {/* Portrait Frame */}
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-white/10 bg-[#090D16] shadow-[0_0_50px_rgba(163,230,53,0.12)]">
                <img
                  src={myPhoto}
                  alt="Wassim Abdelli"
                  className="h-full w-full object-cover object-top"
                />

                {/* Editorial dark fade overlays */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090D16] via-[#090D16]/25 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#090D16]/40 via-transparent to-transparent"
                />

                {/* Subtle bottom editorial caption */}
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-xl border border-white/10 bg-[#090D16]/75 px-4 py-3 backdrop-blur-md">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
                      STATUS
                    </p>
                    <p className="mt-0.5 flex items-center gap-2 text-xs font-medium text-slate-100">
                      <span className="h-2 w-2 rounded-full bg-[#A3E635] animate-pulse" />
                      Open to opportunities
                    </p>
                  </div>
                  <span className="font-mono text-xs text-[#A3E635]">2026</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
