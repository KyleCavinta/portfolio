'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import AnimatedBackground from './components/AnimatedBackground';
import TechStackLoop from './components/TechStackLoop';

export default function HomePage() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6 py-20 relative overflow-hidden">
      <AnimatedBackground />
      
      {/* Decorative gradient blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      
      <div className="max-w-6xl w-full text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-12"
        >
          {/* Main heading */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="space-y-4"
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight uppercase tracking-tight">
                <motion.span 
                  className="block"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                >
                  HEY, I AM
                </motion.span>
                <motion.span 
                  className="block text-outline text-5xl md:text-6xl lg:text-7xl mt-3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                >
                  MICHAEL ANTHONY
                </motion.span>
                <motion.span 
                  className="block text-outline text-5xl md:text-6xl lg:text-7xl"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7, duration: 0.6 }}
                >
                  CAVINTA
                </motion.span>
              </h1>
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.8 }}
              className="text-lg md:text-xl lg:text-2xl font-light tracking-wide"
              style={{ color: 'var(--text-muted)' }}
            >
              BUT YOU CAN CALL ME <span className="font-bold" style={{ color: 'var(--foreground)' }}>KYLE</span>
            </motion.h2>
          </div>

          {/* Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="space-y-5 max-w-3xl mx-auto"
          >
            <p
              className="text-base md:text-lg font-light"
              style={{ color: 'var(--text-secondary)' }}
            >
              Software Developer specializing in building scalable web and mobile applications
            </p>

            <div
              className="flex flex-wrap items-center justify-center gap-2 text-base md:text-lg"
              style={{ color: 'var(--text-secondary)' }}
            >
              <span>Expert in</span>
              <TechStackLoop />
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 pt-6 justify-center items-center"
          >
            <Link
              href="/work"
              className="group relative inline-flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-full transition-all duration-300 cursor-pointer backdrop-blur-sm"
            >
              <span className="text-sm md:text-base font-medium tracking-wide">View My Projects</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 px-6 py-3 hover:bg-white/5 border border-transparent hover:border-white/10 rounded-full transition-all duration-300 cursor-pointer"
            >
              <span className="text-sm md:text-base font-medium tracking-wide" style={{ color: 'var(--text-muted)' }}>Get In Touch</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" style={{ color: 'var(--text-muted)' }} />
            </Link>
          </motion.div>

        </motion.div>
      </div>
    </main>
  );
}
