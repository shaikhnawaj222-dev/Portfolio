import { useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
export default function AnimatedBackground() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Apply spring physics for ultra-smooth lag-free motion
  const springConfig = { damping: 50, stiffness: 200, mass: 1 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  // Mappings for different speeds
  const x1 = useTransform(springX, (val) => val * 0.8);
  const y1 = useTransform(springY, (val) => val * 0.8);

  const x2 = useTransform(springX, (val) => -val * 0.6);
  const y2 = useTransform(springY, (val) => -val * 0.6);

  const x3 = useTransform(springX, (val) => val * 0.4);
  const y3 = useTransform(springY, (val) => -val * 0.4);

  useEffect(() => {
    const handleMouseMove = (e) => {
      // Calculate mouse displacement relative to center of the viewport
      const targetX = (e.clientX - window.innerWidth / 2) * 0.05;
      const targetY = (e.clientY - window.innerHeight / 2) * 0.05;
      x.set(targetX);
      y.set(targetY);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [x, y]);

  return (
    <div className="fixed inset-0 -z-20 overflow-hidden bg-bg-light dark:bg-bg-dark transition-colors duration-300">
      {/* Technical Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.02)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.012)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.012)_1px,transparent_1px)] bg-size-[40px_40px]" />

      {/* Vignette Shadowing */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(248,250,252,0.45)_75%)] dark:bg-[radial-gradient(circle_at_center,transparent_0%,rgba(5,8,22,0.85)_80%)]" />

      {/* Floating Blob 1: Cobalt Blue (Active top-left) */}
      <motion.div
        className="absolute top-[10%] left-[10%] w-75 md:w-150 h-75 md:h-150 rounded-full bg-blue-500/10 dark:bg-blue-600/5 blur-[80px] md:blur-[140px] pointer-events-none transform-gpu will-change-transform"
        style={{
          x: x1,
          y: y1,
        }}
      />

      {/* Floating Blob 2: Cyan Neon (Active bottom-right) */}
      <motion.div
        className="absolute bottom-[10%] right-[10%] w-62.5 md:w-125 h-62.5 md:h-125 rounded-full bg-cyan-400/10 dark:bg-cyan-500/5 blur-[80px] md:blur-[140px] pointer-events-none transform-gpu will-change-transform"
        style={{
          x: x2,
          y: y2,
        }}
      />

      {/* Floating Blob 3: Violet Purple (Deep ambient middle) */}
      <motion.div
        className="absolute top-[35%] right-[25%] w-50 md:w-112.5 h-50 md:h-112.5 rounded-full bg-purple-500/8 dark:bg-indigo-500/3 blur-[80px] md:blur-[120px] pointer-events-none transform-gpu will-change-transform"
        style={{
          x: x3,
          y: y3,
        }}
      />
    </div>
  );
}
