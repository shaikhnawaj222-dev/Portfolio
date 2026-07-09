import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

export default function Magnetic({ children, range = 50, strength = 0.35 }) {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    
    // Calculate the center of the element
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    
    // Distance from center of element to mouse
    const distanceX = clientX - centerX;
    const distanceY = clientY - centerY;
    
    // Euclidean distance
    const distance = Math.hypot(distanceX, distanceY);
    
    if (distance < range) {
      // Calculate pull based on distance (closer = stronger pull)
      const factor = (range - distance) / range; // 0 to 1
      setPosition({
        x: distanceX * strength * factor,
        y: distanceY * strength * factor
      });
    } else {
      setPosition({ x: 0, y: 0 });
    }
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const { x, y } = position;

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x, y }}
      transition={{ type: 'spring', stiffness: 120, damping: 15, mass: 0.1 }}
      className="inline-block"
    >
      {children}
    </motion.div>
  );
}
