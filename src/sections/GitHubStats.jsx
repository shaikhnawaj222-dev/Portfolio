import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { GitBranch, GitPullRequest, Star, Calendar, MessageSquare } from 'lucide-react';

const mockRepos = [
  {
    name: 'aetherflow-api-service',
    desc: 'The MVC server core for AetherFlow. Includes Express controllers, validation schemas (Zod), JWT token paths, and WebSocket handlers.',
    stars: 12,
    forks: 4,
    lang: 'JavaScript',
    langColor: 'bg-yellow-400'
  },
  {
    name: 'react-motion-springs',
    desc: 'Utility hook and component wrappers that decouple spring coordinate interpolation, optimizing high-performance page layout transitions.',
    stars: 28,
    forks: 7,
    lang: 'TypeScript',
    langColor: 'bg-blue-500'
  }
];

// Helper to generate contributions grid
const generateContributions = () => {
  const contributions = [];
  const levels = [0, 0, 1, 1, 2, 2, 3, 4]; // weights for level randomizer
  
  // 24 columns, 7 rows (fits nicely on all responsive grids)
  for (let col = 0; col < 24; col++) {
    const column = [];
    for (let row = 0; row < 7; row++) {
      const level = levels[Math.floor(Math.random() * levels.length)];
      const commits = level === 0 ? 0 : Math.floor(Math.random() * (level * 3)) + 1;
      column.push({ level, commits });
    }
    contributions.push(column);
  }
  return contributions;
};

export default function GitHubStats() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });
  const [hoveredCell, setHoveredCell] = useState(null);
  const [contributions] = useState(() => generateContributions());

  const totalCommits = 1424;

  return (
    <section 
      id="github" 
      className="py-24 relative overflow-hidden"
      ref={containerRef}
    >
      <div className="max-w-6xl mx-auto px-6 z-10 relative">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.35 }}
          className="text-center mb-16"
        >
          <h2 className="font-space text-xs font-bold tracking-[0.25em] text-blue-600 dark:text-cyan-400 uppercase mb-3">
            06 . DEVELOPER ACTIVITY
          </h2>
          <h3 className="font-space text-3xl sm:text-4xl font-bold tracking-tight text-text-light dark:text-text-dark">
            GitHub Commit Patterns
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Contribution Grid Graph */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.35 }}
              className="glass-premium rounded-3xl p-6 border border-border-light dark:border-border-dark flex flex-col text-left relative"
            >
              {/* Graph Title */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2 text-text-light dark:text-text-dark">
                  <Calendar size={18} className="text-blue-600 dark:text-cyan-400" />
                  <span className="font-space font-bold text-sm tracking-wider">
                    {totalCommits} Commits in past 365 Days
                  </span>
                </div>
                <span className="font-space text-[10px] text-secondary-light dark:text-secondary-dark font-semibold tracking-widest uppercase">
                  ACTIVE SCHEDULE
                </span>
              </div>

              {/* Grid Wrapper */}
              <div className="overflow-x-auto no-scrollbar pb-3">
                <div className="flex gap-1 min-w-max">
                  {contributions.map((col, colIdx) => (
                    <div key={colIdx} className="flex flex-col gap-1">
                      {col.map((cell, rowIdx) => {
                        // Determine styling based on color level
                        let bgClass = 'bg-slate-200/40 dark:bg-slate-800/30';
                        if (cell.level === 1) bgClass = 'bg-blue-300/40 dark:bg-cyan-900/40';
                        if (cell.level === 2) bgClass = 'bg-blue-400/60 dark:bg-cyan-800/60';
                        if (cell.level === 3) bgClass = 'bg-blue-600/80 dark:bg-cyan-500/70';
                        if (cell.level === 4) bgClass = 'bg-blue-600 dark:bg-cyan-400';

                        return (
                          <div
                            key={rowIdx}
                            onMouseEnter={() => setHoveredCell({ commits: cell.commits, col: colIdx, row: rowIdx })}
                            onMouseLeave={() => setHoveredCell(null)}
                            className={`w-3.5 h-3.5 rounded-[3px] transition-transform duration-150 hover:scale-110 cursor-crosshair ${bgClass}`}
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>

              {/* Grid Legend & Info */}
              <div className="flex items-center justify-between mt-4 text-[10px] font-space font-bold tracking-wider text-secondary-light dark:text-secondary-dark">
                <span>Less</span>
                <div className="flex items-center gap-1">
                  <span className="w-3 h-3 rounded-xs bg-slate-200/40 dark:bg-slate-800/30" />
                  <span className="w-3 h-3 rounded-xs bg-cyan-900/40" />
                  <span className="w-3 h-3 rounded-xs bg-cyan-800/60" />
                  <span className="w-3 h-3 rounded-xs bg-cyan-500/70" />
                  <span className="w-3 h-3 rounded-xs bg-cyan-400" />
                </div>
                <span>More</span>
              </div>

              {/* Tooltip Overlay */}
              {hoveredCell && (
                <div className="absolute top-4 right-6 px-3 py-1.5 rounded-lg glass border border-blue-500/10 dark:border-cyan-400/10 font-space text-[10px] font-bold text-text-light dark:text-text-dark pointer-events-none">
                  {hoveredCell.commits} commits on cell [{hoveredCell.col}, {hoveredCell.row}]
                </div>
              )}
            </motion.div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { label: 'PULL REQUESTS', count: 42, icon: <GitPullRequest size={16} /> },
                { label: 'CODE REVIEWS', count: 18, icon: <MessageSquare size={16} /> },
                { label: 'STARS EARNED', count: 40, icon: <Star size={16} /> }
              ].map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  whileHover={{ y: -4, scale: 1.02 }}
                  className="glass-premium rounded-2xl p-4 border border-border-light dark:border-border-dark flex flex-col text-left"
                >
                  <span className="text-secondary-light dark:text-secondary-dark mb-2">
                    {stat.icon}
                  </span>
                  <span className="text-xl md:text-2xl font-bold font-space text-text-light dark:text-text-dark">
                    {stat.count}
                  </span>
                  <span className="text-[9px] font-bold tracking-widest font-space text-secondary-light dark:text-secondary-dark mt-1 uppercase">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Repositories List */}
          <div className="lg:col-span-4 flex flex-col gap-6 w-full text-left">
            {mockRepos.map((repo, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 10 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                whileHover={{ 
                  rotateX: 6, 
                  rotateY: -6, 
                  z: 10,
                  scale: 1.02,
                  transition: { duration: 0.25 }
                }}
                style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
                className="glass-premium rounded-3xl p-6 border border-border-light dark:border-border-dark flex flex-col h-full group cursor-pointer"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-1.5 text-blue-600 dark:text-cyan-400">
                    <GitBranch size={16} />
                    <span className="font-space font-bold text-sm tracking-wider hover:underline">
                      {repo.name}
                    </span>
                  </div>
                </div>

                <p className="font-space text-xs text-secondary-light dark:text-secondary-dark leading-relaxed grow mb-6">
                  {repo.desc}
                </p>

                {/* Repo Meta Footer */}
                <div className="flex items-center gap-4 text-[10px] font-space font-bold tracking-wider text-secondary-light dark:text-secondary-dark">
                  <div className="flex items-center gap-1.5">
                    <span className={`w-2.5 h-2.5 rounded-full ${repo.langColor}`} />
                    <span>{repo.lang}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star size={12} />
                    <span>{repo.stars}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <GitBranch size={12} />
                    <span>{repo.forks}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
