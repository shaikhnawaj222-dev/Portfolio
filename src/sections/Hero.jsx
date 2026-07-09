import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin, Terminal, Sparkles } from 'lucide-react';
import Magnetic from '../components/Magnetic';
import HeroCanvas from '../components/HeroCanvas';

const roles = [
  'MERN Stack Developer',
  'React.js Developer',
  'Passionate Web Learner',
  'Frontend Developer Aspirant'
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { y: 15, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 180,
      damping: 20
    }
  }
};

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Self-typing logic
  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timer;

    const handleType = () => {
      if (!isDeleting) {
        setDisplayText(currentRole.substring(0, displayText.length + 1));
        if (displayText === currentRole) {
          timer = setTimeout(() => setIsDeleting(true), 2000); // Hold role
        } else {
          timer = setTimeout(handleType, 80);
        }
      } else {
        setDisplayText(currentRole.substring(0, displayText.length - 1));
        if (displayText === '') {
          setIsDeleting(false);
          setRoleIndex((roleIndex + 1) % roles.length);
        } else {
          timer = setTimeout(handleType, 40);
        }
      }
    };

    timer = setTimeout(handleType, isDeleting ? 40 : 80);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  // Statistics
  const stats = [
    { value: '3+', label: 'Projects Completed' },
    { value: '2+', label: 'Tech Stack Handled' },
    { value: '1.1k+', label: 'Git Commits' },
    { value: '1+', label: 'Year Coding Journey' }
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center pt-24 md:pt-32 pb-16 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10 w-full">
        {/* Left Column: Copywriting & Actions */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 flex flex-col text-left"
        >
          {/* Futuristic Micro-badge */}
          <motion.div
            variants={itemVariants}
            className="w-fit flex items-center gap-2 px-3 py-1.5 rounded-full border border-blue-500/20 dark:border-cyan-400/20 bg-blue-50/50 dark:bg-slate-900/30 text-blue-600 dark:text-cyan-400 font-space text-[10px] font-bold tracking-[0.25em] uppercase mb-6"
          >
            <Sparkles size={11} className="animate-spin" />
            AVAILABLE FOR HIRE
          </motion.div>

          {/* Large Typography Name & Subtext */}
          <motion.h1
            variants={itemVariants}
            className="font-space text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-text-light dark:text-text-dark leading-tight mb-4"
          >
            <span className="block text-slate-400 font-medium text-lg md:text-xl tracking-[0.3em] uppercase mb-1">
              Hello, I am
            </span>
            <span className="bg-linear-to-r from-blue-600 to-cyan-500 dark:from-blue-400 dark:to-cyan-300 bg-clip-text text-transparent">
              Nawaz Shaikh
            </span>
          </motion.h1>

          {/* Role self-typing marquee container */}
          <motion.div
            variants={itemVariants}
            className="h-8 md:h-10 mb-6 flex items-center"
          >
            <span className="font-space text-xl md:text-2xl font-semibold tracking-wide text-text-light dark:text-text-dark opacity-90 cursor-blink">
              {displayText}
            </span>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="font-space text-sm md:text-base text-secondary-light dark:text-secondary-dark max-w-xl leading-relaxed mb-10"
          >
            A passionate MERN Stack & React.js fresher graduate seeking an
            entry-level Frontend or Full-Stack developer position. Skilled in
            building responsive interfaces, API endpoints, and eager to learn
            industry-standard workflows.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center gap-4 mb-12"
          >
            <Magnetic range={30}>
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById("projects")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-blue-600 dark:bg-cyan-400 text-white dark:text-bg-dark font-space font-bold text-xs md:text-sm tracking-wider shadow-lg shadow-blue-500/20 dark:shadow-cyan-400/10 hover:shadow-xl transition-all duration-300 group"
              >
                VIEW PROJECTS
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
            </Magnetic>

            <Magnetic range={30}>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="flex items-center gap-2 px-6 py-3.5 rounded-2xl border border-border-light dark:border-border-dark text-text-light dark:text-text-dark font-space font-bold text-xs md:text-sm tracking-wider hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                GET IN TOUCH
              </a>
            </Magnetic>

            <Magnetic range={30}>
              <a
                href="/nawaz-shaikh-resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3.5 rounded-2xl border border-dashed border-blue-500/30 text-blue-600 dark:text-cyan-400 font-space font-bold text-xs tracking-wider hover:bg-blue-50/50 dark:hover:bg-cyan-950/20 transition-all duration-300"
              >
                <Download size={14} />
                RESUME
              </a>
            </Magnetic>
          </motion.div>

          {/* Social connections */}
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-4 text-secondary-light dark:text-secondary-dark"
          >
            <span className="font-space text-xs tracking-widest uppercase">
              Connect:
            </span>
            <a
              href="https://github.com/shaikhnawaj222-dev"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-600 dark:hover:text-cyan-400 transition-colors"
            >
              <Github size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/nawaz-shaikh-ba75ab412"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-600 dark:hover:text-cyan-400 transition-colors"
            >
              <Linkedin size={18} />
            </a>
          </motion.div>
        </motion.div>

        {/* Right Column: Code Widget Dashboard & Stats */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="lg:col-span-5 relative w-full flex flex-col items-center min-h-105"
        >
          {/* 3D Constellation Mesh Background */}
          <HeroCanvas />

          {/* Glowing backplate for dashboard */}
          <div className="absolute inset-0 m-auto w-72 h-72 bg-linear-to-r from-blue-600 to-cyan-400 rounded-full blur-[100px] opacity-15 pointer-events-none" />

          {/* Interactive IDE Glass Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full rounded-3xl glass border border-border-light dark:border-border-dark shadow-2xl p-5 mb-8 relative overflow-hidden group hover:border-blue-500/25 dark:hover:border-cyan-400/20 transition-colors"
          >
            {/* Header circles */}
            <div className="flex items-center justify-between pb-3 border-b border-border-light dark:border-border-dark mb-4">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-red-400/80" />
                <span className="w-3 h-3 rounded-full bg-yellow-400/80" />
                <span className="w-3 h-3 rounded-full bg-green-400/80" />
              </div>
              <span className="font-space text-[10px] text-secondary-light dark:text-secondary-dark tracking-widest uppercase flex items-center gap-1.5">
                <Terminal size={11} /> main.jsx
              </span>
            </div>

            {/* Simulated code snippet */}
            <pre className="font-mono text-[11px] sm:text-xs text-secondary-light dark:text-secondary-dark leading-relaxed text-left overflow-x-auto no-scrollbar">
              <code>
                <span className="text-purple-500 dark:text-purple-400">
                  const
                </span>{" "}
                <span className="text-blue-600 dark:text-blue-400">
                  developer
                </span>{" "}
                = &#123;
                <br />
                &nbsp;&nbsp;name:{" "}
                <span className="text-green-500">"Nawaz Shaikh"</span>,<br />
                &nbsp;&nbsp;roles: [
                <span className="text-green-500">"MERN"</span>,{" "}
                <span className="text-green-500">"React"</span>],
                <br />
                &nbsp;&nbsp;metrics: &#123;
                <br />
                &nbsp;&nbsp;&nbsp;&nbsp;commits:{" "}
                <span className="text-orange-500">1400</span>,<br />
                &nbsp;&nbsp;&nbsp;&nbsp;cleanCode:{" "}
                <span className="text-orange-500">true</span>
                <br />
                &nbsp;&nbsp;&#125;,
                <br />
                &nbsp;&nbsp;readyForInterview:{" "}
                <span className="text-orange-500">() =&gt;</span> &#123;
                <br />
                &nbsp;&nbsp;&nbsp;&nbsp;return{" "}
                <span className="text-green-500">"Always"</span>;<br />
                &nbsp;&nbsp;&#125;
                <br />
                &#125;;
              </code>
            </pre>
          </motion.div>

          {/* Stats Dashboard Grid */}
          <div className="grid grid-cols-2 gap-4 w-full">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 + idx * 0.1 }}
                whileHover={{ y: -4, scale: 1.02 }}
                className="glass-premium rounded-2xl p-4 border border-border-light dark:border-border-dark flex flex-col text-center"
              >
                <span className="text-2xl sm:text-3xl font-bold font-space bg-linear-to-r from-blue-600 to-cyan-500 dark:from-blue-400 dark:to-cyan-300 bg-clip-text text-transparent">
                  {stat.value}
                </span>
                <span className="text-[10px] sm:text-xs font-semibold tracking-wider font-space text-secondary-light dark:text-secondary-dark mt-1">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
