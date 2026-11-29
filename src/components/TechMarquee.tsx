const technologies = [
  'FLUTTER',
  'NESTJS',
  'SPRING BOOT',
  'FASTAPI',
  'REACT',
  'TYPESCRIPT',
  'PYTHON',
  'DOCKER',
  'POSTGRESQL',
  'AI / LLM',
]

function TechMarquee() {
  const items = [...technologies, ...technologies]

  return (
    <div className="w-full bg-lime-400 text-slate-950 font-mono font-bold py-3 overflow-hidden select-none">
      <div className="animate-marquee items-center gap-6 whitespace-nowrap">
        {items.map((tech, index) => (
          <span key={`${tech}-${index}`} className="inline-flex items-center gap-6 text-sm tracking-wider">
            <span>{tech}</span>
            <span aria-hidden="true">•</span>
          </span>
        ))}
      </div>
    </div>
  )
}

export default TechMarquee
