import { motion } from "framer-motion";
import { Play, Code, Github, ExternalLink } from "lucide-react";

export default function ProjectCard({ project, idx, isInView, onSelect }) {
  return (
    <motion.div
      onClick={onSelect}
      initial={{ opacity: 0, y: 15 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
      transition={{ duration: 0.35, delay: idx * 0.05 }}
      whileHover={{
        rotateX: 5,
        rotateY: -5,
        z: 10,
        scale: 1.02,
        transition: { duration: 0.25 },
      }}
      style={{ transformStyle: "preserve-3d", perspective: 1000 }}
      className="glass-premium rounded-3xl overflow-hidden border border-border-light dark:border-border-dark flex flex-col group cursor-pointer"
    >
      {/* Laptop mockup preview */}
      <div
        className={`relative aspect-16/10 ${project.image} flex items-center justify-center p-6 border-b border-border-light dark:border-border-dark overflow-hidden`}
        data-cursor="view"
      >
        {/* Tech grid mock overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] bg-size-[16px_16px] pointer-events-none" />

        {/* Laptop Mockup Box */}
        <div className="w-[85%] aspect-16/10 bg-slate-950 rounded-lg border border-white/20 p-2 shadow-2xl relative transition-transform duration-500 group-hover:scale-[1.03] flex flex-col justify-between">
          <div className="flex gap-1 mb-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500/60" />
            <span className="w-1.5 h-1.5 rounded-full bg-yellow-500/60" />
            <span className="w-1.5 h-1.5 rounded-full bg-green-500/60" />
          </div>

          {/* Internal Mock Content */}
          <div className="grow rounded bg-slate-900 overflow-hidden flex flex-col items-center justify-center p-3 relative border border-white/5">
            <Code className="text-cyan-400/40 w-10 h-10 mb-1 animate-pulse" />
            <span className="font-space text-[8px] text-cyan-400/60 tracking-wider text-center uppercase">
              {project.title.split(" ")[0]}
            </span>
          </div>
        </div>

        {/* Hover overlay play button */}
        <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10 pointer-events-none">
          <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white">
            <Play size={18} fill="currentColor" />
          </div>
        </div>
      </div>

      {/* Text Description Block */}
      <div className="p-6 flex flex-col grow text-left">
        <span className="font-space text-[10px] font-bold tracking-[0.2em] text-blue-600 dark:text-cyan-400 uppercase mb-2">
          {project.category}
        </span>

        <h4 className="font-space font-bold text-base text-text-light dark:text-text-dark mb-2 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors">
          {project.title}
        </h4>

        <p className="font-space text-xs text-secondary-light dark:text-secondary-dark leading-relaxed mb-6 grow">
          {project.tagline}
        </p>

        {/* Tech badges */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.tech.slice(0, 4).map((t, index) => (
            <span
              key={index}
              className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800/80 border border-border-light dark:border-border-dark font-space text-[10px] font-semibold text-secondary-light dark:text-secondary-dark"
            >
              {t}
            </span>
          ))}
          {project.tech.length > 4 && (
            <span className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800/80 border border-border-light dark:border-border-dark font-space text-[10px] font-semibold text-secondary-light dark:text-secondary-dark">
              +{project.tech.length - 4} more
            </span>
          )}
        </div>

        {/* Footer Action Links */}
        <div className="flex items-center gap-4 border-t border-border-light dark:border-border-dark pt-4">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-1.5 font-space text-xs font-bold text-secondary-light hover:text-text-light dark:text-secondary-dark dark:hover:text-text-dark transition-colors"
          >
            <Github size={14} /> Source
          </a>
          <a
            onClick={(e) => {
              e.stopPropagation();
              onSelect();
            }}
            className="ml-auto flex items-center gap-1.5 font-space text-xs font-bold text-blue-600 dark:text-cyan-400 hover:underline"
          >
            Details <ExternalLink size={12} />
          </a>
        </div>
      </div>
    </motion.div>
  );
}
