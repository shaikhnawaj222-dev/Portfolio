import { useEffect, useRef } from 'react';

export default function HeroCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;

    // Handle responsiveness
    const resizeCanvas = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      canvas.width = rect.width || 400;
      canvas.height = rect.height || 400;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // 3D Particles configuration
    const numParticles = 42;
    const particles = [];
    const maxDistance = 75; // Distance threshold to draw connection lines
    const focalLength = 250;

    // Initialize random 3D points inside a sphere
    for (let i = 0; i < numParticles; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 110 * Math.cbrt(Math.random()); // Sphere radius limit

      particles.push({
        x: r * Math.sin(phi) * Math.cos(theta),
        y: r * Math.sin(phi) * Math.sin(theta),
        z: r * Math.cos(phi),
        baseX: r * Math.sin(phi) * Math.cos(theta),
        baseY: r * Math.sin(phi) * Math.sin(theta),
        baseZ: r * Math.cos(phi),
        speedX: (Math.random() - 0.5) * 0.2,
        speedY: (Math.random() - 0.5) * 0.2,
        speedZ: (Math.random() - 0.5) * 0.2
      });
    }

    // Mouse coordinates tracking
    let mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      // Calculate coordinates relative to center of canvas
      mouse.targetX = (e.clientX - rect.left - canvas.width / 2) * 0.08;
      mouse.targetY = (e.clientY - rect.top - canvas.height / 2) * 0.08;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Animation Loop
    let angleX = 0.003;
    let angleY = 0.004;

    const render = () => {
      // Check if Hero Canvas is visible in viewport before rendering
      const rect = canvas.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) {
        animationFrameId = requestAnimationFrame(render);
        return; // Skip calculations and drawing
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const cx = canvas.width / 2;
      const cy = canvas.height / 2;

      // Smooth mouse coordinate interpolation (dampening)
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      // Rotate viewpoint base angles slightly on mouse offset
      const currentAngleX = angleX + mouse.y * 0.002;
      const currentAngleY = angleY + mouse.x * 0.002;

      const cosX = Math.cos(currentAngleX);
      const sinX = Math.sin(currentAngleX);
      const cosY = Math.cos(currentAngleY);
      const sinY = Math.sin(currentAngleY);

      // Map particles coordinate drift and apply rotations
      const projected = particles.map(p => {
        // Apply tiny floating drift
        p.x += p.speedX;
        p.y += p.speedY;
        p.z += p.speedZ;

        // Bounce back if they drift too far from core sphere boundaries
        const distFromCenter = Math.hypot(p.x, p.y, p.z);
        if (distFromCenter > 130) {
          p.speedX *= -1;
          p.speedY *= -1;
          p.speedZ *= -1;
        }

        // Euler Rotate X
        const y1 = p.y * cosX - p.z * sinX;
        const z1 = p.z * cosX + p.y * sinX;

        // Euler Rotate Y
        const x2 = p.x * cosY - z1 * sinY;
        const z2 = z1 * cosY + p.x * sinY;

        // Perspective Projection coordinates
        const scale = focalLength / (focalLength + z2);
        return {
          x: cx + x2 * scale,
          y: cy + y1 * scale,
          depth: z2,
          scale: scale,
          rawX: x2,
          rawY: y1,
          rawZ: z2
        };
      });

      // Draw connection lines first (render behind particles)
      const maxDistSq = maxDistance * maxDistance;
      for (let i = 0; i < projected.length; i++) {
        const p1 = projected[i];
        for (let j = i + 1; j < projected.length; j++) {
          const p2 = projected[j];

          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < maxDistSq) {
            const dist = Math.sqrt(distSq);
            const opacity = (1 - dist / maxDistance) * 0.15; // Fade lines based on distance
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            
            // Draw lines using a soft cyan/blue gradient color
            ctx.strokeStyle = `rgba(34, 211, 238, ${opacity})`;
            ctx.lineWidth = 0.5 * p1.scale;
            ctx.stroke();
          }
        }
      }

      // Draw 3D particles
      projected.forEach(p => {
        const depthNormalized = (p.depth + 130) / 260; // Map depth from 0 to 1
        const radius = Math.max(0.8, depthNormalized * 2.5 + 0.6);
        const opacity = Math.max(0.1, depthNormalized * 0.7 + 0.1);

        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, 2 * Math.PI);
        ctx.fillStyle = `rgba(34, 211, 238, ${opacity})`;
        ctx.fill();
        
        // Add particle glows
        if (depthNormalized > 0.8) {
          ctx.shadowBlur = 6;
          ctx.shadowColor = 'rgba(6, 182, 212, 0.4)';
        } else {
          ctx.shadowBlur = 0;
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute inset-0 w-full h-full pointer-events-none z-0" 
    />
  );
}
