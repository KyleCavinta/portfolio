'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedBackground from '../components/AnimatedBackground';
import { PROJECTS } from '@/app/constants/projects';

export default function WorkPage() {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  return (
    <main className="min-h-screen relative">
      <AnimatedBackground />
      
      <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
        {/* Left Side - Project Preview */}
        <div className="hidden lg:flex items-center justify-center p-8 relative">
          <AnimatePresence mode="wait">
            {hoveredProject !== null && (
              <motion.div
                key={hoveredProject}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="w-full max-w-lg"
              >
                <div className="relative aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-purple-600/30 via-blue-600/30 to-pink-600/30 backdrop-blur-xl border border-white/20 shadow-2xl">
                  {/* Animated gradient background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-blue-500/10 to-pink-500/10 animate-pulse" />
                  
                  {/* Content */}
                  <div className="relative h-full flex flex-col items-center justify-center p-12 text-center">
                    <motion.div
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.2, duration: 0.5 }}
                    >
                      <h3 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
                        {PROJECTS[hoveredProject].title}
                      </h3>
                      <p className="text-lg mb-6" style={{ color: 'var(--text-secondary)' }}>
                        {PROJECTS[hoveredProject].description}
                      </p>
                      <div className="inline-block px-6 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
                        <span className="text-sm font-medium">{PROJECTS[hoveredProject].year}</span>
                      </div>
                    </motion.div>
                  </div>

                  {/* Decorative elements */}
                  <div className="absolute top-8 right-8 w-24 h-24 bg-white/5 rounded-full blur-2xl" />
                  <div className="absolute bottom-8 left-8 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Side - Project List */}
        <div className="flex flex-col justify-center px-8 md:px-16 py-24 lg:py-32">
          <div className="max-w-2xl w-full">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-12"
            >
              <div className="flex items-center justify-between mb-8">
                <h1 className="text-5xl md:text-6xl font-bold uppercase tracking-tight">
                  PROJECTS
                </h1>
                <span className="text-2xl font-bold text-gray-500">{PROJECTS.length}</span>
              </div>
              <div className="h-px bg-white/20 w-full" />
            </motion.div>

            <div className="space-y-0">
              {PROJECTS.map((project, index) => (
                <Link
                  key={index}
                  href={`/work/${project.slug}`}
                >
                  <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 + 0.2, duration: 0.5 }}
                    onMouseEnter={() => setHoveredProject(index)}
                    onMouseLeave={() => setHoveredProject(null)}
                    className="group cursor-pointer border-b border-white/10 py-6 hover:bg-white/5 transition-all duration-300"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 flex-1">
                        <motion.span
                          initial={{ opacity: 0 }}
                          animate={{ opacity: hoveredProject === index ? 1 : 0 }}
                          className="text-xl"
                        >
                          →
                        </motion.span>
                        <h3 className="text-xl md:text-2xl font-medium group-hover:translate-x-2 transition-transform duration-300">
                          {project.title}
                        </h3>
                      </div>
                      <div className="flex items-center gap-8">
                        <span className="text-sm hidden md:block" style={{ color: 'var(--text-muted)' }}>
                          {project.description}
                        </span>
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: hoveredProject === index ? 1 : 0 }}
                          className="w-3 h-3 rounded-full bg-white"
                        />
                      </div>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
