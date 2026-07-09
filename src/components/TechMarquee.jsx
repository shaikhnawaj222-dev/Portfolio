const techs = [
  { name: "React.js", color: "from-blue-400 to-blue-600" },
  { name: "JavaScript", color: "from-yellow-400 to-amber-500" },
  { name: "TypeScript", color: "from-blue-500 to-indigo-600" },
  { name: "Node.js", color: "from-green-400 to-emerald-600" },
  { name: "Express.js", color: "from-slate-400 to-slate-600" },
  { name: "MongoDB", color: "from-green-500 to-green-700" },
  { name: "Tailwind CSS", color: "from-cyan-400 to-blue-500" },
  { name: "Framer Motion", color: "from-purple-400 to-pink-600" },
  {
    name: "Gsap",
    color: "from-black to-slate-800 dark:from-white dark:to-slate-300",
  },
  { name: "Git & GitHub", color: "from-slate-500 to-slate-800" },
  { name: "Vite", color: "from-purple-500 to-amber-500" },
  {
    name: "Next.js",
    color: "from-slate-700 to-black dark:from-slate-300 dark:to-white",
  },
  { name: "REST APIs", color: "from-sky-400 to-blue-600" },
  { name: "Supabase", color: "from-emerald-400 to-green-600" },
  { name: "Firebase", color: "from-amber-400 to-orange-600" },
  { name: "Redux Toolkit", color: "from-purple-500 to-indigo-700" },
  { name: "Docker", color: "from-blue-400 to-sky-600" },
  {
    name: "Vercel",
    color: "from-black to-slate-800 dark:from-white dark:to-slate-300",
  },
  { name: "Render", color: "from-emerald-400 to-green-600" },
];

export default function TechMarquee() {
  // Duplicate list twice to ensure seamless looping scroll
  const marqueeItems = [...techs, ...techs, ...techs];

  return (
    <div className="relative w-full py-8 overflow-hidden bg-slate-50/30 dark:bg-[#080d24]/30 backdrop-blur-sm border-y border-border-light dark:border-border-dark select-none pointer-events-none">
      {/* Blurs overlaying sides for fading gradient effect */}
      <div className="absolute top-0 left-0 bottom-0 w-16 md:w-32 bg-linear-to-r from-bg-light dark:from-bg-dark to-transparent z-10" />
      <div className="absolute top-0 right-0 bottom-0 w-16 md:w-32 bg-linear-to-l from-bg-light dark:from-bg-dark to-transparent z-10" />

      {/* Marquee Runner */}
      <div className="flex w-max gap-6 animate-marquee">
        {marqueeItems.map((tech, idx) => (
          <div
            key={idx}
            className="flex items-center gap-3 px-6 py-3 rounded-2xl glass-premium border border-border-light dark:border-border-dark shadow-sm"
          >
            {/* Soft color indicator dot */}
            <span
              className={`w-2.5 h-2.5 rounded-full bg-linear-to-br ${tech.color} shadow-[0_0_8px_currentColor]`}
            />
            <span className="font-space font-bold text-sm tracking-wider text-text-light dark:text-text-dark">
              {tech.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
