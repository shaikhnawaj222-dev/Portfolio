import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Search } from 'lucide-react';
import ProjectCard from '../components/ProjectCard';

const projectsData = [
  {
    id: 1,
    title: "AI Mock Interview Platform",
    category: "Full-Stack",
    tagline:
      "AI-driven real-time mock interviews with feedback & performance reports",
    desc: "An advanced full-stack preparation workspace that generates custom technical interview questions, evaluates user answers in real-time, and scores overall developer readiness.",
    tech: [
      "React.js",
      "Node.js",
      "Express",
      "MongoDB",
      "Gemini AI",
      "Tailwind CSS",
    ],
    liveUrl: "https://ai-interview-preparation-1-u507.onrender.com",
    githubUrl: "https://github.com/shaikhnawaj222-dev/Ai-Interview-preparation",
    image: "bg-gradient-to-br from-violet-900 to-slate-950",
    features: [
      "Interactive AI interview panel conducting real-time Q&A sessions.",
      "Intelligent response analysis generating dynamic scoring metrics.",
      "Instant feedback summaries highlighting strengths and development areas.",
    ],
    challenges:
      "Managing multi-turn dialog context and handling latency during real-time evaluations.",
    solutions:
      "Implemented optimized prompt engineering and API request flows to ensure structured, lag-free candidate responses.",
    results:
      "Created a training simulator that evaluates developer answers instantly, reducing general mock-cycle preparations.",
  },
  {
    id: 2,
    title: "KrishiKalyan Agri-Commerce Portal",
    category: "Full-Stack",
    tagline: "MERN stack agriculture bazaar with Gemini AI integration",
    desc: "An localized web app designed for farmers around Dharangaon to showcase crops, query real-time crop pricing feeds, and get AI-based crop pathology diagnoses.",
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Gemini API",
      "Tailwind CSS",
      "Puppeteer",
      "Lucide React",
      "JWT & Bcrypt.js",
      "Multer",
      "Zod"
    ],
    liveUrl: "https://krishikalyan.example.com",
    githubUrl: "https://github.com",
    image: "bg-gradient-to-br from-emerald-900 to-green-950",
    features: [
      "Visual catalog listing of crops with location filters.",
      "Gemini LLM integration providing Marathi language soil reports.",
      "Active cron services caching mandi market rates from data APIs.",
    ],
    challenges:
      "Farmers faced interface confusion when looking for crop prices on slow rural cellular network feeds.",
    solutions:
      "Built dynamic service caches and lightweight JSON models, compressing image payloads by 50% to load in sub-2 seconds on 3G connections.",
    results:
      "Helped 40+ local farmers coordinate sales and reduced manual price lookup delays by 60%.",
  },
  {
    id: 3,
    title: "CampusConnect College Portal",
    category: "Full-Stack",
    tagline: "Real-time collaborative resources and note sharing",
    desc: "A community resource engine for KBCNMU university departments, enabling students to coordinate campus notifications, upload lecture notes, and chat in real-time.",
    tech: [
      "React.js",
      "Node.js",
      "Express",
      "MongoDB",
      "Socket.io",
      "Tailwind CSS",
    ],
    liveUrl: "https://campusconnect.example.com",
    githubUrl: "https://github.com",
    image: "bg-gradient-to-br from-indigo-900 to-slate-950",
    features: [
      "Categorized note repository (PDFs) with instant download paths.",
      "Real-time departmental announcement boards using WebSockets.",
      "JWT tokens authentication with role-based dashboard clearances (HOD, Students).",
    ],
    challenges:
      "High note upload frequencies during exam schedules created file buffer blockages and memory leaks.",
    solutions:
      "Refactored backend logic to pipe upload streams directly to cloud buckets and implemented pagination in feed scroll views.",
    results:
      "Eased resource access for 200+ students and reduced admin file sharing paperwork to zero.",
  },
];

export default function Projects({ setSelectedProject }) {
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  // Filter projects based on category and search query
  const filteredProjects = projectsData.filter(project => {
    const matchesCategory = filter === 'All' || project.category === filter;
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          project.tech.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="projects" ref={containerRef} className="py-24 relative overflow-hidden">
      {/* Visual background lights */}
      <div className="absolute top-[30%] -left-37.5 w-96 h-96 bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] -right-37.5 w-96 h-96 bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 z-10 relative">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-space text-xs font-bold tracking-[0.25em] text-blue-600 dark:text-cyan-400 uppercase mb-3">
            03 . CREATIVE PORTFOLIO
          </h2>
          <h3 className="font-space text-3xl sm:text-4xl font-bold tracking-tight text-text-light dark:text-text-dark">
            Featured Projects
          </h3>
        </motion.div>

        {/* Filters and Search Bar Container */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
          {/* Category Filters */}
          <div className="flex items-center gap-2 border border-border-light dark:border-border-dark p-1.5 rounded-2xl bg-white/20 dark:bg-bg-dark/30 backdrop-blur-md">
            {['All', 'Full-Stack', 'Frontend'].map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-xl font-space font-semibold text-xs tracking-wider transition-all duration-300 cursor-pointer ${
                  filter === cat 
                    ? 'bg-blue-600 dark:bg-cyan-400 text-white dark:text-bg-dark shadow-sm' 
                    : 'text-secondary-light dark:text-secondary-dark hover:text-text-light dark:hover:text-text-dark'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-secondary-light dark:text-secondary-dark">
              <Search size={16} />
            </span>
            <input
              type="text"
              placeholder="Search tech or tools..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 rounded-2xl border border-border-light dark:border-border-dark bg-white/20 dark:bg-bg-dark/30 backdrop-blur-md font-space text-xs tracking-wider text-text-light dark:text-text-dark placeholder:text-secondary-light dark:placeholder:text-secondary-dark focus:outline-none focus:border-blue-500 dark:focus:border-cyan-400 transition-colors"
            />
          </div>
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              idx={idx}
              isInView={isInView}
              onSelect={() => setSelectedProject(project)}
            />
          ))}
        </div>
      </div>

    </section>
  );
}
