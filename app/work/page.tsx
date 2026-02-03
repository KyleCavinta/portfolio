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
                className="w-full max-w-lg group"
              >
                <div className="relative aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-purple-600/30 via-blue-600/30 to-pink-600/30 backdrop-blur-xl border-2 border-white/20 shadow-2xl">
                  {/* Project Image with zoom effect */}
                  {PROJECTS[hoveredProject].image && (
                    <motion.img 
                      src={PROJECTS[hoveredProject].image} 
                      alt={PROJECTS[hoveredProject].title}
                      className="absolute inset-0 w-full h-full object-cover"
                      initial={{ scale: 1 }}
                      animate={{ scale: 1.05 }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                    />
                  )}
                  
                  {/* Enhanced overlay gradient with glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20" />
                  
                  {/* Animated border glow */}
                  <div className="absolute inset-0 rounded-3xl border-2 border-transparent bg-gradient-to-br from-purple-500/50 via-blue-500/50 to-pink-500/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ maskImage: 'linear-gradient(white, white)', WebkitMaskImage: 'linear-gradient(white, white)' }} />
                  
                  {/* Shine effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    initial={{ x: '-100%' }}
                    animate={{ x: '200%' }}
                    transition={{ duration: 1.5, ease: "easeInOut" }}
                  />
                  
                  {/* Content */}
                  <div className="relative h-full flex flex-col items-center justify-end p-8 text-center">
                    <motion.div
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.2, duration: 0.5 }}
                      className="space-y-3"
                    >
                      <motion.h3 
                        className="text-3xl md:text-4xl font-bold leading-tight text-white drop-shadow-lg"
                        initial={{ y: 10 }}
                        animate={{ y: 0 }}
                        transition={{ delay: 0.3, duration: 0.5 }}
                      >
                        {PROJECTS[hoveredProject].title}
                      </motion.h3>
                      <motion.p 
                        className="text-base text-gray-100 drop-shadow-md"
                        initial={{ y: 10 }}
                        animate={{ y: 0 }}
                        transition={{ delay: 0.4, duration: 0.5 }}
                      >
                        {PROJECTS[hoveredProject].description}
                      </motion.p>
                      <motion.div 
                        className="inline-block px-5 py-2 bg-white/25 backdrop-blur-md rounded-full border border-white/40 shadow-lg"
                        initial={{ scale: 0.9 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.5, duration: 0.5 }}
                      >
                        <span className="text-sm font-semibold text-white">{PROJECTS[hoveredProject].year}</span>
                      </motion.div>
                    </motion.div>
                  </div>
                  
                  {/* Corner accents */}
                  <div className="absolute top-4 left-4 w-12 h-12 border-l-2 border-t-2 border-white/30 rounded-tl-2xl" />
                  <div className="absolute bottom-4 right-4 w-12 h-12 border-r-2 border-b-2 border-white/30 rounded-br-2xl" />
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
