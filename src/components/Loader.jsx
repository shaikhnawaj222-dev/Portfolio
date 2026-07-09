import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const canvasRef = useRef(null);

  // Loading progress calculation
  useEffect(() => {
    const startTime = Date.now();
    const duration = 1000; // 1.0 second loading duration

    const updateProgress = () => {
      const elapsed = Date.now() - startTime;
      const percent = Math.min(100, Math.floor((elapsed / duration) * 100));

      setProgress(percent);

      if (elapsed < duration) {
        requestAnimationFrame(updateProgress);
      } else {
        setTimeout(() => {
          setIsFinished(true);
          setTimeout(onComplete, 350); // Allow fadeout animation to complete
        }, 150);
      }
    };

    requestAnimationFrame(updateProgress);
  }, [onComplete]);

  // 3D Canvas Particle Sphere
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let animationFrameId;

    // Set canvas dimensions
    const setDimensions = () => {
      canvas.width = 280;
      canvas.height = 280;
    };
    setDimensions();

    // 3D Point configuration
    const points = [];
    const numPoints = 90;
    const sphereRadius = 80;

    // Distribute points evenly on sphere using Fibonacci Spiral algorithm
    for (let i = 0; i < numPoints; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / numPoints);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      points.push({
        x: sphereRadius * Math.sin(phi) * Math.cos(theta),
        y: sphereRadius * Math.sin(phi) * Math.sin(theta),
        z: sphereRadius * Math.cos(phi),
      });
    }

    // Rotation speeds (Euler angles)
    let rotX = 0.005;
    let rotY = 0.008;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      const focalLength = 220;

      // Project 3D to 2D
      const projected = points.map((p) => {
        // Rotate X
        const cosX = Math.cos(rotX);
        const sinX = Math.sin(rotX);
        const y1 = p.y * cosX - p.z * sinX;
        const z1 = p.z * cosX + p.y * sinX;
        p.y = y1;
        p.z = z1;

        // Rotate Y
        const cosY = Math.cos(rotY);
        const sinY = Math.sin(rotY);
        const x2 = p.x * cosY - p.z * sinY;
        const z2 = p.z * cosY + p.x * sinY;
        p.x = x2;
        p.z = z2;

        // Perspective projection
        const scale = focalLength / (focalLength + p.z);
        return {
          x: cx + p.x * scale,
          y: cy + p.y * scale,
          depth: p.z,
          scale: scale,
        };
      });

      // Draw particles
      projected.forEach((p) => {
        // Map depth to size and opacity (closer = larger/brighter)
        const depthNormalized = (p.depth + sphereRadius) / (2 * sphereRadius); // 0 to 1
        const radius = Math.max(1, depthNormalized * 2.8 + 0.8);
        const opacity = Math.max(0.12, depthNormalized * 0.7 + 0.1);

        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, 2 * Math.PI);
        // Blend colors based on depth (front is Cyan, back is deep blue/indigo)
        ctx.fillStyle = `rgba(34, 211, 238, ${opacity})`;
        ctx.fill();

        // Add subtle shadow glows for the closest particles
        if (depthNormalized > 0.75) {
          ctx.shadowBlur = 8;
          ctx.shadowColor = "rgba(6, 182, 212, 0.5)";
        } else {
          ctx.shadowBlur = 0;
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.03,
            transition: { duration: 0.35, ease: "easeOut" },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#030611] text-white"
        >
          {/* Subtle grid background for loader */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-size-[30px_30px]" />

          <div className="relative flex flex-col items-center justify-center max-w-md px-6 text-center">
            {/* 3D Sphere Canvas Wrapper */}
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative w-70 h-70 mb-8"
            >
              <canvas
                ref={canvasRef}
                className="absolute inset-0 z-10 pointer-events-none"
              />

              {/* Glowing Inner Core */}
              <div className="absolute inset-0 m-auto w-12 h-12 bg-cyan-500 rounded-full blur-[25px] opacity-70 animate-pulse" />
              <div className="absolute inset-0 m-auto w-6 h-6 bg-blue-500 rounded-full blur-[10px] opacity-80" />
            </motion.div>

            {/* Logo & Text Anim */}
            <div className="overflow-hidden mb-1">
              <motion.h1
                initial={{ y: 50 }}
                animate={{ y: 0 }}
                transition={{
                  duration: 0.8,
                  ease: [0.215, 0.61, 0.355, 1],
                  delay: 0.2,
                }}
                className="text-2xl font-bold tracking-[0.25em] font-space text-white uppercase"
              >
                Nawaz Shaikh
              </motion.h1>
            </div>

            <div className="overflow-hidden mb-8">
              <motion.p
                initial={{ y: 30 }}
                animate={{ y: 0 }}
                transition={{
                  duration: 0.8,
                  ease: [0.215, 0.61, 0.355, 1],
                  delay: 0.4,
                }}
                className="text-xs tracking-[0.4em] font-space text-cyan-400 uppercase font-semibold"
              >
                Full Stack Developer
              </motion.p>
            </div>

            {/* Progress counter & bar */}
            <div className="w-45 flex flex-col items-center">
              <span className="text-sm font-semibold tracking-widest text-slate-400 font-space mb-2">
                {progress}%
              </span>

              {/* Loading Bar Track */}
              <div className="w-full h-0.5 bg-slate-800 rounded-full overflow-hidden relative">
                <motion.div
                  className="h-full bg-linear-to-r from-blue-500 to-cyan-400 shadow-[0_0_8px_#22d3ee]"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Glowing bottom blob */}
            <div className="absolute -bottom-25 left-1/2 -translate-x-1/2 w-48 h-48 bg-linear-to-tr from-cyan-500 to-blue-600 rounded-full blur-[90px] opacity-10" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
