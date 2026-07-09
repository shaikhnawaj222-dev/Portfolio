import { useEffect, useState, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [cursorType, setCursorType] = useState("default"); // 'default', 'hover', 'view', 'click'
  const [isVisible, setIsVisible] = useState(false);
  const [hasMoved, setHasMoved] = useState(false);

  const currentTypeRef = useRef("default");

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Separate springs for x and y to create a lagging trailing circle
  const springConfig = { damping: 30, stiffness: 280, mass: 0.5 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const moveCursor = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!hasMoved) {
        setHasMoved(true);
        setIsVisible(true);
      }
    };

    const handleMouseLeaveWindow = () => setIsVisible(false);
    const handleMouseEnterWindow = () => setIsVisible(true);

    window.addEventListener("mousemove", moveCursor, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeaveWindow);
    document.addEventListener("mouseenter", handleMouseEnterWindow);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mouseleave", handleMouseLeaveWindow);
      document.removeEventListener("mouseenter", handleMouseEnterWindow);
    };
  }, [mouseX, mouseY, hasMoved]);

  useEffect(() => {
    const handleMouseOver = (e) => {
      let newType = "default";
      const target = e.target.closest("[data-cursor]");

      if (target) {
        newType = target.getAttribute("data-cursor");
      } else if (
        e.target.closest("a") ||
        e.target.closest("button") ||
        e.target.closest("input") ||
        e.target.closest("textarea") ||
        e.target.closest("select") ||
        e.target.closest(".cursor-pointer")
      ) {
        newType = "hover";
      }

      if (currentTypeRef.current !== newType) {
        currentTypeRef.current = newType;
        setCursorType(newType);
      }
    };

    window.addEventListener("mouseover", handleMouseOver);
    return () => {
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  if (!isVisible) return null;

  // Variants based on hover styles
  const variants = {
    default: {
      width: 12,
      height: 12,
      backgroundColor: "rgba(34, 211, 238, 0.8)", // Cyan
      border: "0px solid transparent",
    },
    hover: {
      width: 48,
      height: 48,
      backgroundColor: "rgba(96, 165, 250, 0.15)", // Light blue tinted fill
      border: "1.5px solid rgba(96, 165, 250, 0.8)", // Cobalt stroke
      mixBlendMode: "normal",
    },
    view: {
      width: 72,
      height: 72,
      backgroundColor: "rgba(255, 255, 255, 1)",
      mixBlendMode: "difference",
      border: "0px solid transparent",
    },
    click: {
      width: 8,
      height: 8,
      backgroundColor: "rgba(34, 211, 238, 1)",
      border: "0px solid transparent",
    },
  };

  return (
    <>
      {/* Lagging Trailing Ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-50 -translate-x-1/2 -translate-y-1/2 hidden md:flex items-center justify-center font-space text-[9px] font-bold tracking-widest text-bg-dark uppercase transform-gpu will-change-transform"
        style={{
          x: cursorX,
          y: cursorY,
        }}
        variants={variants}
        animate={cursorType}
        transition={{ type: "spring", stiffness: 400, damping: 28 }}
      >
        {cursorType === "view" && (
          <motion.span
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-black pointer-events-none"
          >
            VIEW
          </motion.span>
        )}
      </motion.div>

      {/* Tiny Point at Absolute Center */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 bg-white rounded-full pointer-events-none z-50 -translate-x-1/2 -translate-y-1/2 hidden md:block transform-gpu will-change-transform"
        style={{
          x: mouseX,
          y: mouseY,
        }}
      />
    </>
  );
}
