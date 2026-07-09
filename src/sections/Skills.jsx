import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Layout, Server, Database, Cpu, Cloud, Globe } from 'lucide-react';

const skillCategories = [
  {
    title: "Frontend",
    icon: <Layout size={20} />,
    color: "border-blue-500/20 text-blue-500",
    skills: [
      { name: "React.js", level: 92 },
      { name: "JavaScript (ES6+)", level: 95 },
      { name: "Next.js", level: 85 },
      { name: "Tailwind CSS [v4.3.1]", level: 90 },
      { name: "HTML5 & CSS3", level: 95 },
    ],
  },
  {
    title: "Backend",
    icon: <Server size={20} />,
    color: "border-green-500/20 text-green-500",
    skills: [
      { name: "Node.js", level: 88 },
      { name: "Express.js", level: 90 },
      { name: "RESTful API", level: 92 },
      { name: "GraphQL", level: 75 },
    ],
  },
  {
    title: "Database",
    icon: <Database size={20} />,
    color: "border-purple-500/20 text-purple-500",
    skills: [
      { name: "MongoDB", level: 86 },
      { name: "MySQL", level: 78 },
      { name: "Mongoose ODM", level: 88 },
      { name: "firebase", level: 80 },
    ],
  },
  {
    title: "AI & Tools",
    icon: <Cpu size={20} />,
    color: "border-cyan-500/20 text-cyan-400",
    skills: [
      { name: "Gemini/OpenAI API", level: 84 },
      { name: "Git & Gitflow", level: 88 },
      { name: "Vite & Webpack", level: 82 },
      { name: "Postman", level: 90 },
    ],
  },
  {
    title: "Deployment & Ops",
    icon: <Cloud size={20} />,
    color: "border-amber-500/20 text-amber-500",
    skills: [
      { name: "Vercel", level: 90 },
      { name: "Render", level: 85 },
      { name: "Docker", level: 70 },
      { name: "AWS (S3/EC2)", level: 68 },
    ],
  },
  {
    title: "Learning (2027 Focus)",
    icon: <Globe size={20} />,
    color: "border-pink-500/20 text-pink-500",
    skills: [
      { name: "TypeScript", level: 80 },
      { name: "React Native", level: 65 },
      { name: "Python", level: 72 },
    ],
  },
];

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section 
      id="skills" 
      className="py-24 relative overflow-hidden"
      ref={ref}
    >
      {/* Background ambient glow */}
      <div className="absolute top-[20%] -right-25 w-72 h-72 bg-blue-600/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] -left-25 w-72 h-72 bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 z-10 relative">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-space text-xs font-bold tracking-[0.25em] text-blue-600 dark:text-cyan-400 uppercase mb-3">
            02 . TECHNICAL STACK
          </h2>
          <h3 className="font-space text-3xl sm:text-4xl font-bold tracking-tight text-text-light dark:text-text-dark">
            Skills & Capabilities
          </h3>
        </motion.div>

        {/* Skill Panels Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              whileHover={{ 
                rotateX: 6, 
                rotateY: -6, 
                z: 10,
                scale: 1.02,
                transition: { duration: 0.25 }
              }}
              style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
              className="glass-premium rounded-3xl p-6 border border-border-light dark:border-border-dark glow-card flex flex-col h-full"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-10 h-10 rounded-2xl bg-slate-50 dark:bg-slate-900 border flex items-center justify-center ${category.color}`}>
                  {category.icon}
                </div>
                <h4 className="font-space font-bold text-base text-text-light dark:text-text-dark">
                  {category.title}
                </h4>
              </div>

              {/* Skills List inside this category */}
              <div className="flex flex-col gap-4 flex-grow">
                {category.skills.map((skill, skillIdx) => (
                  <div key={skillIdx} className="flex flex-col">
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="font-space text-xs font-bold tracking-wide text-text-light dark:text-text-dark/90">
                        {skill.name}
                      </span>
                      <span className="font-space text-[10px] font-bold text-secondary-light dark:text-secondary-dark">
                        {skill.level}%
                      </span>
                    </div>

                    {/* Progress Bar Track */}
                    <div className="w-full h-1.5 bg-slate-200/50 dark:bg-slate-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${skill.level}%` } : {}}
                        transition={{ duration: 0.6, delay: idx * 0.05 + skillIdx * 0.03, ease: 'easeOut' }}
                        className="h-full bg-gradient-to-r from-blue-600 to-cyan-400 dark:from-blue-500 dark:to-cyan-400 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
