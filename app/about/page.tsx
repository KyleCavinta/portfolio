'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import AnimatedBackground from '../components/AnimatedBackground';

export default function AboutPage() {
  return (
    <main className="min-h-screen relative">
      <AnimatedBackground />
      
      <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
        {/* Left Side - Content */}
        <div className="flex items-center justify-center px-8 md:px-16 py-24 lg:py-32 overflow-y-auto">
          <div className="max-w-xl w-full">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <h1 className="text-6xl md:text-7xl font-bold uppercase tracking-tight">
                ABOUT
              </h1>
              
              <div className="h-px bg-white/20 w-full" />
              
              <div className="space-y-6">
                <p className="text-base md:text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  Hey, I'm Michael Anthony Cavinta, 
                  I'm a full-stack developer, UI/UX designer, and front-end web developer. 
                  A tech enthusiast, I love creating innovative solutions and projects 
                  inspired by what I learn, and I'm always eager to learn more about new 
                  technologies and creative coding.
                </p>
              </div>

              {/* Skills Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="space-y-4"
              >
                <h2 className="text-2xl font-bold uppercase tracking-wide">Skills</h2>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <h3 className="text-sm font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>Design</h3>
                    <ul className="space-y-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
                      <li>UI/UX Design</li>
                      <li>Responsive Design</li>
                      <li>Prototyping</li>
                      <li>Visual Design</li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-sm font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>Development</h3>
                    <ul className="space-y-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
                      <li>React & Next.js</li>
                      <li>TypeScript</li>
                      <li>Node.js & APIs</li>
                      <li>MongoDB</li>
                    </ul>
                  </div>
                </div>
              </motion.div>

              <motion.a
                href="/pdf/resumeKyle.pdf"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="inline-flex items-center gap-2 text-sm tracking-wider hover:opacity-70 transition-opacity cursor-pointer"
              >
                <span>→</span> View Resume
              </motion.a>
            </motion.div>
          </div>
        </div>

        {/* Right Side - Image */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative min-h-[400px] lg:min-h-screen"
        >
          <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[var(--background)] lg:w-32 z-10" />
          
          <Image
            src="/kyledev.jpg"
            alt="Michael Anthony Cavinta"
            fill
            className="object-cover object-center"
            priority
          />

        
        </motion.div>
      </div>
    </main>
  );
}
