import { ArrowUp, Github, Linkedin, Mail, Instagram } from "lucide-react";
import Magnetic from "./Magnetic";

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border-light dark:border-border-dark bg-white/20 dark:bg-bg-dark/40 backdrop-blur-md pt-16 pb-8 overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute -bottom-37.5 left-1/2 -translate-x-1/2 w-87.5 md:w-150 h-75 bg-blue-600/5 dark:bg-cyan-500/5 rounded-full blur-[80px] md:blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          {/* Logo Brand */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <a href="#home" className="flex items-center gap-2 group mb-3">
              <div className="w-9 h-9 rounded-full bg-linear-to-tr from-blue-600 to-cyan-400 flex items-center justify-center font-space font-bold text-sm text-white shadow-md shadow-blue-500/25">
                NS
              </div>
              <span className="font-space font-bold tracking-wider text-text-light dark:text-text-dark text-lg">
                NAWAZ
                <span className="text-blue-600 dark:text-cyan-400">SHAIKH</span>
              </span>
            </a>
            <p className="font-space text-xs md:text-sm text-secondary-light dark:text-secondary-dark max-w-xs leading-relaxed">
              Self-taught MERN Stack Developer building high-performance, fluid,
              and premium digital solutions.
            </p>
          </div>

          {/* Social Handles */}
          <div className="flex items-center gap-4">
            {[
              {
                icon: <Github size={18} />,
                url: "https://github.com/shaikhnawaj222-dev",
                label: "GitHub",
              },
              {
                icon: <Linkedin size={18} />,
                url: "https://www.linkedin.com/in/nawaz-shaikh-ba75ab412",
                label: "LinkedIn",
              },
              {
                icon: <Mail size={18} />,
                url: "https://mail.google.com",
                label: "Email",
              },
              {
                icon: <Instagram size={18} />,
                url: "https://instagram.com",
                label: "Instagram",
              },
            ].map((social, idx) => (
              <Magnetic key={idx} range={35}>
                <a
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-full border border-border-light dark:border-border-dark flex items-center justify-center text-secondary-light dark:text-secondary-dark hover:text-blue-600 dark:hover:text-cyan-400 hover:border-blue-500/30 dark:hover:border-cyan-400/30 bg-slate-50/50 dark:bg-slate-900/50 transition-all duration-300"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              </Magnetic>
            ))}
          </div>

          {/* Back to Top */}
          <Magnetic range={40}>
            <button
              onClick={handleScrollToTop}
              className="w-12 h-12 rounded-full bg-blue-600 dark:bg-cyan-400 text-white dark:text-bg-dark flex items-center justify-center shadow-lg shadow-blue-500/20 dark:shadow-cyan-400/10 hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer"
              aria-label="Back to Top"
            >
              <ArrowUp size={20} className="animate-bounce" />
            </button>
          </Magnetic>
        </div>

        <hr className="border-border-light dark:border-border-dark mb-8" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-space text-md text-secondary-light dark:text-secondary-dark">
            &copy; {currentYear} Nawaz Shaikh. All rights reserved. Designed for
            Silicon Valley.
          </p>
          <div className="flex items-center gap-6 font-space text-md text-secondary-light dark:text-secondary-dark">
            <a
              href="#about"
              className="hover:text-blue-600 dark:hover:text-cyan-400 transition-colors"
            >
              About
            </a>
            <a
              href="#projects"
              className="hover:text-blue-600 dark:hover:text-cyan-400 transition-colors"
            >
              Projects
            </a>
            <a
              href="#experience"
              className="hover:text-blue-600 dark:hover:text-cyan-400 transition-colors"
            >
              Timeline
            </a>
            <a
              href="#contact"
              className="hover:text-blue-600 dark:hover:text-cyan-400 transition-colors"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
