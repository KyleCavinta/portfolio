'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const spheres: Array<{
      x: number;
      y: number;
      radius: number;
      vx: number;
      vy: number;
      opacity: number;
    }> = [];

    for (let i = 0; i < 5; i++) {
      spheres.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 150 + 100,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        opacity: Math.random() * 0.3 + 0.1,
      });
    }

    function animate() {
      if (!canvas || !ctx) return;
      
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      spheres.forEach((sphere) => {
        sphere.x += sphere.vx;
        sphere.y += sphere.vy;

        if (sphere.x < -sphere.radius) sphere.x = canvas.width + sphere.radius;
        if (sphere.x > canvas.width + sphere.radius) sphere.x = -sphere.radius;
        if (sphere.y < -sphere.radius) sphere.y = canvas.height + sphere.radius;
        if (sphere.y > canvas.height + sphere.radius) sphere.y = -sphere.radius;

        const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
        const baseColor = isDark ? [80, 80, 80] : [200, 200, 200];
        const highlightColor = isDark ? '255, 255, 255' : '100, 100, 100';
        
        const gradient = ctx.createRadialGradient(
          sphere.x,
          sphere.y,
          0,
          sphere.x,
          sphere.y,
          sphere.radius
        );
        
        gradient.addColorStop(0, `rgba(${baseColor[0]}, ${baseColor[1]}, ${baseColor[2]}, ${sphere.opacity})`);
        gradient.addColorStop(0.5, `rgba(${baseColor[0] - 20}, ${baseColor[1] - 20}, ${baseColor[2] - 20}, ${sphere.opacity * 0.5})`);
        gradient.addColorStop(1, `rgba(${baseColor[0] - 40}, ${baseColor[1] - 40}, ${baseColor[2] - 40}, 0)`);

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(sphere.x, sphere.y, sphere.radius, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = `rgba(${highlightColor}, ${sphere.opacity * 0.3})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(sphere.x + 20, sphere.y - 20, sphere.radius * 0.3, 0, Math.PI * 2);
        ctx.stroke();
      });

      requestAnimationFrame(animate);
    }

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <canvas ref={canvasRef} className="w-full h-full" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/20" />
    </div>
  );
}
