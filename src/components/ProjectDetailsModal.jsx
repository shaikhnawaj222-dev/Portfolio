import { motion } from "framer-motion";
import {
  X,
  Code,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  ExternalLink,
  Github,
} from "lucide-react";
import Magnetic from "./Magnetic";

export default function ProjectDetailsModal({ selectedProject, onClose }) {
  if (!selectedProject) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop cover */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/60 backdrop-blur-md"
      />

      {/* Modal Dialog */}
      <motion.div
        layoutId={`project-container-${selectedProject.id}`}
        className="relative w-full max-w-2xl bg-white dark:bg-bg-dark rounded-3xl overflow-hidden border border-border-light dark:border-border-dark shadow-2xl z-10 max-h-[90vh] overflow-y-auto"
      >
        {/* Image Banner */}
        <div
          className={`relative h-48 md:h-60 ${selectedProject.image} flex items-center justify-center p-6 border-b border-border-light dark:border-border-dark`}
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-950/30 backdrop-blur-md border border-white/10 text-white flex items-center justify-center hover:scale-105 active:scale-95 transition-transform cursor-pointer"
          >
            <X size={18} />
          </button>
          <div className="w-[45%] aspect-16/10 bg-slate-950 rounded border border-white/20 p-1 shadow-2xl flex flex-col justify-between">
            <div className="flex gap-0.5">
              <span className="w-1 h-1 rounded-full bg-red-500/60" />
              <span className="w-1 h-1 rounded-full bg-yellow-500/60" />
              <span className="w-1 h-1 rounded-full bg-green-500/60" />
            </div>
            <div className="grow rounded bg-slate-900 flex items-center justify-center p-2 relative border border-white/5">
              <Code className="text-cyan-400/40 w-8 h-8 mb-1 animate-pulse" />
            </div>
          </div>
        </div>

        {/* Scrollable details information */}
        <div className="p-6 md:p-8 text-left">
          <span className="font-space text-[10px] font-bold tracking-[0.25em] text-blue-600 dark:text-cyan-400 uppercase">
            {selectedProject.category}
          </span>

          <h3 className="font-space font-bold text-2xl text-text-light dark:text-text-dark mt-1 mb-4">
            {selectedProject.title}
          </h3>

          <p className="font-space text-sm text-secondary-light dark:text-secondary-dark leading-relaxed mb-6">
            {selectedProject.desc}
          </p>

          {/* Tech Details Badges */}
          <div className="flex flex-wrap gap-2 mb-6">
            {selectedProject.tech.map((t, idx) => (
              <span
                key={idx}
                className="px-3 py-1 rounded-lg bg-slate-50 dark:bg-slate-900 border border-border-light dark:border-border-dark font-space text-[10px] md:text-xs font-semibold text-secondary-light dark:text-secondary-dark"
              >
                {t}
              </span>
            ))}
          </div>

          <hr className="border-border-light dark:border-border-dark mb-6" />

          {/* Recruiter Specs: Features, Challenges, Results */}
          <div className="space-y-6">
            {/* Features */}
            <div>
              <h5 className="font-space font-bold text-sm text-text-light dark:text-text-dark flex items-center gap-2 mb-2.5">
                <CheckCircle
                  size={16}
                  className="text-blue-600 dark:text-cyan-400"
                />
                Key Features Built
              </h5>
              <ul className="list-disc pl-6 space-y-1.5">
                {selectedProject.features.map((feature, idx) => (
                  <li
                    key={idx}
                    className="font-space text-xs md:text-sm text-secondary-light dark:text-secondary-dark leading-relaxed"
                  >
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* Technical Challenges */}
            <div>
              <h5 className="font-space font-bold text-sm text-text-light dark:text-text-dark flex items-center gap-2 mb-2">
                <AlertCircle size={16} className="text-amber-500" />
                Technical Challenges Faced
              </h5>
              <p className="font-space text-xs md:text-sm text-secondary-light dark:text-secondary-dark leading-relaxed">
                {selectedProject.challenges}
              </p>
            </div>

            {/* Resolutions & solutions */}
            <div>
              <h5 className="font-space font-bold text-sm text-text-light dark:text-text-dark flex items-center gap-2 mb-2">
                <Code size={16} className="text-blue-500" />
                The Engineering Solution
              </h5>
              <p className="font-space text-xs md:text-sm text-secondary-light dark:text-secondary-dark leading-relaxed">
                {selectedProject.solutions}
              </p>
            </div>

            {/* Measurable Results */}
            <div>
              <h5 className="font-space font-bold text-sm text-text-light dark:text-text-dark flex items-center gap-2 mb-2">
                <TrendingUp size={16} className="text-green-500" />
                Measurable Business Results
              </h5>
              <p className="font-space text-xs md:text-sm text-secondary-light dark:text-secondary-dark leading-relaxed">
                {selectedProject.results}
              </p>
            </div>
          </div>

          {/* Footer buttons */}
          <div className="flex items-center gap-4 mt-8 border-t border-border-light dark:border-border-dark pt-6">
            <Magnetic range={30}>
              <a
                href={selectedProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 dark:bg-cyan-400 text-white dark:text-bg-dark font-space font-bold text-xs tracking-wider"
              >
                LIVE DEPLOYMENT <ExternalLink size={12} />
              </a>
            </Magnetic>

            <Magnetic range={30}>
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3 rounded-xl border border-border-light dark:border-border-dark text-text-light dark:text-text-dark font-space font-bold text-xs tracking-wider"
              >
                GITHUB REPO <Github size={12} />
              </a>
            </Magnetic>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
