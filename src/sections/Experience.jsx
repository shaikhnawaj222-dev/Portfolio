import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, Briefcase, Code, GraduationCap, Trophy } from 'lucide-react';

const achievements = [
  {
    date: 'Jul 2026 - Sep 2026',
    icon: <Briefcase size={18} />,
    title: 'Web Developer Intern',
    subtitle: 'TechSolvers Solutions, Pune (Remote)',
    desc: 'Completed a remote web developer internship post-graduation. Constructed interactive UI pages, debugged Node controller endpoints, and validated MongoDB schemas.'
  },
  {
    date: 'Jun 2026',
    icon: <GraduationCap size={18} />,
    title: 'BCA Graduation (Honors)',
    subtitle: 'KBCNMU University, Jalgaon',
    desc: 'Graduated with a Bachelor of Computer Applications degree scoring an A+ grade. Focus areas: web technologies, database administration, and software logic.'
  },
  {
    date: 'Mar 2026',
    icon: <Award size={18} />,
    title: 'BCA Capstone Project Leader',
    subtitle: 'Department of Computer Applications',
    desc: 'Led a 3-student team to architect, build, and deploy our final-year MERN project. Evaluated with outstanding marks by external reviewers.'
  },
  {
    date: 'Jan 2026',
    icon: <Trophy size={18} />,
    title: 'Finalist - Smart India Hackathon (SIH)',
    subtitle: 'Ministry of Education, Government of India',
    desc: 'Led our college team to the SIH national finals. Coded the MERN stack portal coordinating grievance reports and scheduling rural infrastructure tasks.'
  },
  {
    date: 'Sep 2025',
    icon: <Code size={18} />,
    title: 'University Coding Champion',
    subtitle: 'KBCNMU Youth Fest Technical Event',
    desc: 'Placed 1st out of 150+ student coders in speed coding and program debugging events held at the university level.'
  }
];

export default function Experience() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  return (
    <section 
      id="experience" 
      className="py-24 relative overflow-hidden"
      ref={containerRef}
    >
      <div className="max-w-6xl mx-auto px-6 z-10 relative">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-space text-xs font-bold tracking-[0.25em] text-blue-600 dark:text-cyan-400 uppercase mb-3">
            04 . CREDENTIALS & ROADMAP
          </h2>
          <h3 className="font-space text-3xl sm:text-4xl font-bold tracking-tight text-text-light dark:text-text-dark">
            Timeline & Achievements
          </h3>
        </div>

        {/* Timeline representation */}
        <div className="relative max-w-3xl mx-auto pl-6 md:pl-0">
          
          {/* Vertical Center Line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[2px] bg-slate-200 dark:bg-slate-800 -translate-x-1/2" />

          {/* Timeline Nodes */}
          <div className="space-y-12">
            {achievements.map((item, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div key={idx} className="relative flex flex-col md:flex-row items-start md:items-center">
                  
                  {/* Timeline Anchor Node */}
                  <div className="absolute left-6 md:left-1/2 top-1.5 md:top-1/2 w-8 h-8 rounded-full bg-slate-50 dark:bg-[#050816] border-2 border-blue-600 dark:border-cyan-400 -translate-x-1/2 -translate-y-1/2 z-10 flex items-center justify-center text-blue-600 dark:text-cyan-400 shadow-md">
                    {item.icon}
                  </div>

                  {/* Left Side Content (Desktop) */}
                  <div className={`w-full md:w-1/2 text-left md:text-right pr-0 md:pr-12 md:pl-0 pl-12 ${
                    isEven ? 'md:block hidden' : 'md:hidden block opacity-0 pointer-events-none'
                  }`}>
                    {isEven && (
                      <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: idx * 0.12 }}
                        className="glass-premium rounded-3xl p-6 border border-border-light dark:border-border-dark flex flex-col"
                      >
                        <span className="font-space font-bold text-xs text-blue-600 dark:text-cyan-400 mb-1">
                          {item.date}
                        </span>
                        <h4 className="font-space font-bold text-base text-text-light dark:text-text-dark">
                          {item.title}
                        </h4>
                        <h5 className="font-space text-xs text-slate-400 font-semibold mb-3">
                          {item.subtitle}
                        </h5>
                        <p className="font-space text-xs text-secondary-light dark:text-secondary-dark leading-relaxed">
                          {item.desc}
                        </p>
                      </motion.div>
                    )}
                  </div>

                  {/* Right Side Content (Desktop) */}
                  <div className={`w-full md:w-1/2 text-left pl-12 md:pl-12 ${
                    !isEven ? 'md:block block' : 'md:hidden block'
                  }`}>
                    <motion.div
                      initial={{ opacity: 0, x: 30 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.6, delay: idx * 0.12 }}
                      className="glass-premium rounded-3xl p-6 border border-border-light dark:border-border-dark flex flex-col"
                    >
                      <span className="font-space font-bold text-xs text-blue-600 dark:text-cyan-400 mb-1">
                        {item.date}
                      </span>
                      <h4 className="font-space font-bold text-base text-text-light dark:text-text-dark">
                        {item.title}
                      </h4>
                      <h5 className="font-space text-xs text-slate-400 font-semibold mb-3">
                        {item.subtitle}
                      </h5>
                      <p className="font-space text-xs text-secondary-light dark:text-secondary-dark leading-relaxed">
                        {item.desc}
                      </p>
                    </motion.div>
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
