import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { FaRobot } from "react-icons/fa";

import Magnetic from "./Magnetic";

const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Timeline" },
  { id: "services", label: "Services" },
  { id: "github", label: "Activity" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      // Robust viewport intersection check using getBoundingClientRect
      const triggerPoint = window.innerHeight / 3;

      for (let i = 0; i < navItems.length; i++) {
        const item = navItems[i];
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= triggerPoint && rect.bottom >= triggerPoint) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Run once initially to set active section on mount
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setActiveSection(id);
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{
          y: 0,
          opacity: 1,
        }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-40 w-[90%] md:w-[95%] max-w-5xl rounded-full transition-all duration-300 glass-premium shadow-lg ${
          isScrolled
            ? "py-2.5 px-4 md:px-6 border border-border-light dark:border-border-dark"
            : "py-4 px-6 border border-border-light/60 dark:border-border-dark/60"
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Logo / Branding */}
          {/* Logo / Branding */}
          <Magnetic range={25}>
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, "home")}
              className="flex items-center gap-2 group cursor-pointer"
            >
              <div className="w-8 h-8 rounded-full bg-linear-to-tr from-blue-600 to-cyan-400 flex items-center justify-center font-space font-bold text-sm text-white shadow-md shadow-blue-500/25 transition-transform duration-500 group-hover:rotate-180">
                NS
              </div>
            </a>
          </Magnetic>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Magnetic key={item.id} range={20}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`relative px-4 py-2 text-xs xl:text-sm font-space font-semibold tracking-wider transition-colors duration-300 ${
                    activeSection === item.id
                      ? "text-blue-600 dark:text-cyan-400"
                      : "text-secondary-light dark:text-secondary-dark hover:text-text-light dark:hover:text-text-dark"
                  }`}
                >
                  {activeSection === item.id && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 bg-blue-100/50 dark:bg-slate-800/60 rounded-full -z-10 border border-blue-500/10 dark:border-white/5"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                  {item.label}
                </a>
              </Magnetic>
            ))}
          </div>

          {/* Action Buttons: Resume & Dark Mode */}
          <div className="hidden md:flex items-center gap-4">
            {/* Premium CTA Button */}
            <Magnetic range={30}>
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, "contact")}
                className="relative overflow-hidden group flex items-center justify-center gap-1.5 px-4.5 py-2 rounded-full bg-text-light dark:bg-text-dark text-white dark:text-bg-dark font-space whitespace-nowrap font-bold text-xs tracking-wider transition-transform duration-300 hover:scale-110 active:scale-95 shadow-md shadow-slate-900/10 dark:shadow-cyan-500/5"
              >
                HIRE ME
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </Magnetic>
          </div>

          {/* Mobile Bar Controls */}
          <div className="flex lg:hidden items-center gap-3">
            {/* Mobile Chatbot Toggle */}
            <button
              onClick={() => window.dispatchEvent(new Event("open-chatbot"))}
              className="w-8 h-8 rounded-full flex items-center justify-center border border-border-light dark:border-border-dark text-text-light dark:text-text-dark relative cursor-pointer"
              aria-label="Open Chatbot"
            >
              <FaRobot size={14} />
              <span className="absolute top-0.5 right-0.5 w-2 h-2 bg-green-500 rounded-full border border-white dark:border-bg-dark" />
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="w-8 h-8 rounded-md flex items-center justify-center text-text-light dark:text-text-dark cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-35 w-[95%] rounded-3xl glass-premium p-6 shadow-2xl flex flex-col gap-4 border border-border-light dark:border-border-dark lg:hidden"
          >
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`px-4 py-3 rounded-xl font-space font-semibold tracking-wider text-sm transition-colors ${
                    activeSection === item.id
                      ? "bg-blue-50/70 dark:bg-slate-800/80 text-blue-600 dark:text-cyan-400"
                      : "text-secondary-light dark:text-secondary-dark hover:bg-slate-50 dark:hover:bg-slate-800/40"
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </div>

            <hr className="border-border-light dark:border-border-dark" />

            {/* Chatbot trigger in mobile drawer */}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                window.dispatchEvent(new Event("open-chatbot"));
              }}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl border border-dashed border-blue-500/30 text-blue-600 dark:text-cyan-400 font-space font-bold tracking-widest text-xs hover:bg-blue-50/50 dark:hover:bg-cyan-950/20 transition-all shadow-sm cursor-pointer"
            >
              CHAT WITH ASSISTANT
            </button>

            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "contact")}
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-blue-600 dark:bg-cyan-400 text-white dark:text-bg-dark font-space font-bold tracking-widest text-xs hover:bg-blue-700 dark:hover:bg-cyan-300 transition-colors shadow-md"
            >
              HIRE ME NOW
              <ArrowUpRight size={14} />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
