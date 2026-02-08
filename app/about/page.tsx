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
                  I'm Michael Anthony Cavinta, a software developer specializing in building scalable web and mobile applications. 
                  With 3+ years of experience in full-stack development, I've contributed to enterprise-level projects including 
                  asset management systems, e-commerce platforms, and real-time tracking solutions.
                </p>
                <p className="text-base md:text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  I excel at transforming complex business requirements into clean, efficient code using modern technologies 
                  like React, Next.js, and TypeScript. My approach combines technical expertise with strong problem-solving 
                  skills to deliver solutions that drive measurable business impact.
                </p>
                <p className="text-base md:text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  Currently seeking opportunities to contribute to innovative projects where I can leverage my expertise 
                  in frontend development, API integration, and user experience design to create exceptional digital products.
                </p>
              </div>

              {/* Skills Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-bold uppercase tracking-wide">Tech Stack</h2>
                
                {/* Frontend */}
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-cyan-400">Frontend</h3>
                  <div className="flex flex-wrap gap-2">
                    {['Next.js', 'React', 'React Native', 'TypeScript', 'JavaScript', 'Redux Toolkit', 'GraphQL', 'Vue.js', 'Tailwind CSS', 'Bootstrap', 'Material UI', 'Ant Design', 'React Query'].map((skill) => (
                      <span key={skill} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs" style={{ color: 'var(--text-secondary)' }}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Backend */}
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-cyan-400">Backend</h3>
                  <div className="flex flex-wrap gap-2">
                    {['NestJS', 'Node.js', 'REST APIs'].map((skill) => (
                      <span key={skill} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs" style={{ color: 'var(--text-secondary)' }}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Mobile */}
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-cyan-400">Mobile</h3>
                  <div className="flex flex-wrap gap-2">
                    {['React Native'].map((skill) => (
                      <span key={skill} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs" style={{ color: 'var(--text-secondary)' }}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Tools & Workflow */}
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-cyan-400">Tools & Workflow</h3>
                  <div className="flex flex-wrap gap-2">
                    {['Git', 'GitHub', 'Jira', 'Figma', 'Postman', 'CI/CD', 'Cursor', 'Windsurf',].map((skill) => (
                      <span key={skill} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs" style={{ color: 'var(--text-secondary)' }}>
                        {skill}
                      </span>
                    ))}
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
