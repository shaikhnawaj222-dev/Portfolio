import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Layout, Server, Move, RefreshCw, Cpu, Layers } from 'lucide-react';

const services = [
  {
    icon: <Layout size={22} className="text-blue-500" />,
    title: 'React App Building',
    desc: 'Creating interactive frontend components and single-page applications using clean functional structures and state hooks.'
  },
  {
    icon: <Server size={22} className="text-green-500" />,
    title: 'MERN Stack Integration',
    desc: 'Connecting React client views with Express servers and MongoDB databases, utilizing RESTful routing rules.'
  },
  {
    icon: <Move size={22} className="text-purple-500" />,
    title: 'UI Transition & Animation',
    desc: 'Applying simple, clean Framer Motion animations to make website navigations feel modern and fluid.'
  },
  {
    icon: <RefreshCw size={22} className="text-cyan-400" />,
    title: 'API Integration',
    desc: 'Fetching payloads from external endpoints (like weather, news, or agricultural data) and rendering them responsively.'
  },
  {
    icon: <Cpu size={22} className="text-amber-500" />,
    title: 'Clean Code Practices',
    desc: 'Organizing folder architectures logically, writing descriptive variable declarations, and following coding guidelines.'
  },
  {
    icon: <Layers size={22} className="text-pink-500" />,
    title: 'Responsive Layout Design',
    desc: 'Constructing mobile-first layouts that adapt smoothly to smartphones, tablets, and desktop monitors using Tailwind CSS.'
  }
];

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section 
      id="services" 
      className="py-24 relative overflow-hidden"
      ref={ref}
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
            05 . CORE OFFERINGS
          </h2>
          <h3 className="font-space text-3xl sm:text-4xl font-bold tracking-tight text-text-light dark:text-text-dark">
            Professional Services
          </h3>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              whileHover={{ 
                rotateX: 6, 
                rotateY: -6, 
                z: 10,
                scale: 1.02,
                transition: { duration: 0.25 }
              }}
              style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
              className="glass-premium rounded-3xl p-6 border border-border-light dark:border-border-dark flex flex-col text-left group hover:border-blue-500/20 dark:hover:border-cyan-400/20 transition-all duration-300"
            >
              {/* Icon Container */}
              <div className="w-12 h-12 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-border-light dark:border-border-dark flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-105">
                {service.icon}
              </div>

              <h4 className="font-space font-bold text-base text-text-light dark:text-text-dark mb-2">
                {service.title}
              </h4>
              
              <p className="font-space text-xs md:text-sm text-secondary-light dark:text-secondary-dark leading-relaxed">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
