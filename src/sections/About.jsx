import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Lightbulb, ShieldCheck } from 'lucide-react';

const timelineData = [
  {
    year: '2023',
    title: 'BCA Enrollment',
    subtitle: 'Enrolled in KBCNMU affiliated College, Jalgaon',
    desc: 'Began Bachelor of Computer Applications. Learned programming logic (C/C++), web basics (HTML/CSS), and structured databases.'
  },
  {
    year: '2024',
    title: 'Frontend Web Development',
    subtitle: 'JavaScript & React.js Training',
    desc: 'Mastered modern JavaScript ES6+, functional components, hooks, and responsive Tailwind UI designs. Created multiple projects.'
  },
  {
    year: '2025',
    title: 'Full-Stack & Internships',
    subtitle: 'MERN Integration & Remote Intern',
    desc: 'Began building backend routes in Express and controllers in Node. Completed remote developer internships, debugging APIs and models.'
  },
  {
    year: '2026',
    title: 'BCA Graduation',
    subtitle: 'Graduated with A Grade',
    desc: 'Successfully graduated with a BCA degree (A grade).'
  }
];

export default function About() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  // 3D Card Tilt States
  const cardRef = useRef(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    setIsHovered(true);
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;
    
    // Rotate 12 degrees max
    setRotateX(-(mouseY / (height / 2)) * 12);
    setRotateY((mouseX / (width / 2)) * 12);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <section 
      id="about" 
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
            01 . STORY & BACKGROUND
          </h2>
          <h3 className="font-space text-3xl sm:text-4xl font-bold tracking-tight text-text-light dark:text-text-dark">
            Who is Nawaz Shaikh?
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: 3D Profile Card & Core Competency */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.35 }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            
            {/* 3D Profile Tilt Card Wrapper */}
            <div className="w-full relative group">
              {/* Glowing Background shadow - completely static and stationary full-color aura */}
              <div className="absolute -inset-2 bg-linear-to-tr from-[#1e40af] via-[#7c3aed] to-[#06b6d4] rounded-3xl blur-2xl opacity-60 pointer-events-none z-0" />

              {/* Bobbing and Tilting Card */}
              <motion.div
                ref={cardRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                animate={{
                  y: isHovered ? 0 : [0, -10, 0]
                }}
                transition={{
                  y: isHovered 
                    ? { type: 'spring', stiffness: 300, damping: 20 }
                    : { repeat: Infinity, duration: 4, ease: 'easeInOut' }
                }}
                style={{
                  perspective: 1000,
                  transformStyle: 'preserve-3d',
                }}
                className="w-full relative z-10"
              >
                {/* Card Container with custom float elevation and 3D tilt */}
                <motion.div
                  animate={{ 
                    rotateX, 
                    rotateY,
                    y: isHovered ? -12 : 0,
                    z: isHovered ? 30 : 0
                  }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="w-full aspect-5/4 rounded-3xl relative overflow-hidden bg-slate-900 border border-white/10 group-hover:border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.55)] group-hover:shadow-[0_30px_70px_rgba(0,0,0,0.7)] z-10 flex flex-col justify-end transition-shadow duration-500"
                >
                  {/* Profile Image */}
                  <img 
                    src="/profile.jpg" 
                    alt="Nawaz Shaikh Profile" 
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover z-0 transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  
                  {/* Tech grid overlay */}
                  <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.02)_1px,transparent_1px)] bg-size-[16px_16px] opacity-60 z-10 pointer-events-none" />

                  {/* Subtle dark gradient overlay at the very bottom */}
                  <div className="absolute inset-0 bg-linear-to-t from-slate-950/20 via-transparent to-transparent z-10 pointer-events-none" />
                </motion.div>
              </motion.div>
            </div>

            {/* Core Values / What Sets Me Apart */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="glass-premium rounded-2xl p-5 border border-border-light dark:border-border-dark">
                <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-slate-800 flex items-center justify-center text-blue-600 dark:text-cyan-400 mb-3">
                  <Lightbulb size={20} />
                </div>
                <h5 className="font-space font-bold text-sm text-text-light dark:text-text-dark mb-1">
                  Problem Solving
                </h5>
                <p className="font-space text-xs text-secondary-light dark:text-secondary-dark leading-relaxed">
                  Focusing on logical coding bugs, writing clean JavaScript algorithms, and organizing database collections neatly in MongoDB.
                </p>
              </div>

              <div className="glass-premium rounded-2xl p-5 border border-border-light dark:border-border-dark">
                <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-slate-800 flex items-center justify-center text-blue-600 dark:text-cyan-400 mb-3">
                  <ShieldCheck size={20} />
                </div>
                <h5 className="font-space font-bold text-sm text-text-light dark:text-text-dark mb-1">
                  Code Integrity
                </h5>
                <p className="font-space text-xs text-secondary-light dark:text-secondary-dark leading-relaxed">
                  Strong believer in clean formatting, logical comments, structured GitHub branching, and coding standards.
                </p>
              </div>
            </div>

          </motion.div>

          {/* Right Column: Narrative Timeline */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="border-l-2 border-slate-200 dark:border-slate-800 pl-6 md:pl-8 ml-3 space-y-12">
              {timelineData.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 10 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className="relative group"
                >
                  {/* Timeline indicator circle */}
                  <span className="absolute -left-8 md:-left-10 top-1.5 w-4 h-4 rounded-full bg-white dark:bg-bg-dark border-2 border-blue-600 dark:border-cyan-400 group-hover:scale-125 transition-transform duration-300" />
                  
                  <span className="font-space font-bold text-xs tracking-wider text-blue-600 dark:text-cyan-400">
                    {item.year}
                  </span>
                  <h4 className="font-space font-bold text-base md:text-lg text-text-light dark:text-text-dark mt-1">
                    {item.title}
                  </h4>
                  <h5 className="font-space text-xs font-semibold text-slate-400 dark:text-slate-500 mb-2">
                    {item.subtitle}
                  </h5>
                  <p className="font-space text-xs md:text-sm text-secondary-light dark:text-secondary-dark leading-relaxed max-w-xl">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
