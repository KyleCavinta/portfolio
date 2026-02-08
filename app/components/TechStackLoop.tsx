'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const techStack = [
  'React & Next.js',
  'TypeScript',
  'React Native',
  'Node.js & NestJS',
  'REST APIs',
  'Redux Toolkit',
  'Tailwind CSS',
  'Ant Design',
  'GraphQL',
  'Git & CI/CD',
];

export default function TechStackLoop() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % techStack.length);
    }, 2000); // Change every 2 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative inline-flex items-center justify-center min-w-[120px] h-8">
      <AnimatePresence mode="wait">
        <motion.span
          key={currentIndex}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -20, opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute text-base md:text-lg font-semibold"
          style={{ color: 'var(--foreground)' }}
        >
          {techStack[currentIndex]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}
