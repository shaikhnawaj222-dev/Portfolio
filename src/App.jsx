import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Loader from './components/Loader';
import CustomCursor from './components/CustomCursor';
import AnimatedBackground from './components/AnimatedBackground';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import TechMarquee from './components/TechMarquee';
import Chatbot from './components/Chatbot';
import ProjectDetailsModal from './components/ProjectDetailsModal';

import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Experience from './sections/Experience';
import Services from './sections/Services';
import GitHubStats from './sections/GitHubStats';
import Contact from './sections/Contact';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading ? (
          <Loader key="loader" onComplete={() => setIsLoading(false)} />
        ) : (
          <div key="content" className="relative min-h-screen">
            {/* Custom Interactive Elements - Kept outside of animated parent to prevent position:fixed bugs */}
            <CustomCursor />
            <AnimatedBackground />
            <Navbar />
            <Chatbot />

            {/* Main Sections & Footer scroll entry animation */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            >
              <main className="relative z-10 w-full">
                <Hero />
                <TechMarquee />
                <About />
                <Skills />
                <Projects setSelectedProject={setSelectedProject} />
                <Experience />
                <Services />
                <GitHubStats />
                <Contact />
              </main>

              {/* Layout Footer */}
              <Footer />
            </motion.div>

            {/* Project Details Modal - Rendered outside of transformed parent */}
            <AnimatePresence>
              {selectedProject && (
                <ProjectDetailsModal
                  selectedProject={selectedProject}
                  onClose={() => setSelectedProject(null)}
                />
              )}
            </AnimatePresence>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
