'use client';

import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';
import AnimatedBackground from '../../components/AnimatedBackground';
import { PROJECTS } from '@/app/constants/projects';

export default function ProjectDetailPage() {
  const params = useParams();
  const project = PROJECTS.find(p => p.slug === params.slug);

  if (!project) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <AnimatedBackground />
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
          <Link href="/work" className="text-blue-500 hover:underline">
            ← Back to Projects
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen relative">
      <AnimatedBackground />
      
      <div className="max-w-4xl mx-auto px-6 py-24">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <Link 
            href="/work" 
            className="inline-flex items-center gap-2 hover:opacity-70 transition-opacity"
          >
            <span>←</span> Back to Projects
          </Link>
        </motion.div>

        {/* Project Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 uppercase tracking-tight">
            {project.title}
          </h1>
          <div className="flex flex-wrap gap-8 text-sm text-gray-400">
            {project.year && (
              <div>
                <div className="text-xs uppercase tracking-wider mb-1">Year</div>
                <div className="text-white">{project.year}</div>
              </div>
            )}
            {project.client && (
              <div>
                <div className="text-xs uppercase tracking-wider mb-1">Client</div>
                <div className="text-white">{project.client}</div>
              </div>
            )}
            {project.role && (
              <div>
                <div className="text-xs uppercase tracking-wider mb-1">Role</div>
                <div className="text-white">{project.role}</div>
              </div>
            )}
          </div>
        </motion.div>

        {/* Hero Image */}
        {project.image && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-16 aspect-video bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-2xl overflow-hidden"
          >
            <div className="w-full h-full flex items-center justify-center">
              <p className="text-gray-400">Project Image</p>
            </div>
          </motion.div>
        )}

        {/* Overview */}
        {project.overview && (
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mb-16"
          >
            <h2 className="text-3xl font-bold mb-6 uppercase">Overview</h2>
            <p className="text-lg text-gray-300 leading-relaxed">
              {project.overview}
            </p>
          </motion.section>
        )}

        {/* Challenge */}
        {project.challenge && (
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mb-16"
          >
            <h2 className="text-3xl font-bold mb-6 uppercase">Challenge</h2>
            <p className="text-lg text-gray-300 leading-relaxed">
              {project.challenge}
            </p>
          </motion.section>
        )}

        {/* Solution */}
        {project.solution && (
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mb-16"
          >
            <h2 className="text-3xl font-bold mb-6 uppercase">Solution</h2>
            <p className="text-lg text-gray-300 leading-relaxed">
              {project.solution}
            </p>
          </motion.section>
        )}

        {/* Technologies */}
        {project.technologies && project.technologies.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mb-16"
          >
            <h2 className="text-3xl font-bold mb-6 uppercase">Technologies</h2>
            <div className="flex flex-wrap gap-3">
              {project.technologies.map((tech, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.section>
        )}

        {/* Results */}
        {project.results && project.results.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mb-16"
          >
            <h2 className="text-3xl font-bold mb-6 uppercase">Results</h2>
            <ul className="space-y-4">
              {project.results.map((result, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="text-purple-400 mt-1">→</span>
                  <span className="text-lg text-gray-300">{result}</span>
                </li>
              ))}
            </ul>
          </motion.section>
        )}

        {/* Next Project Link */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="pt-16 border-t border-white/10"
        >
          <Link 
            href="/work" 
            className="inline-flex items-center gap-2 text-lg hover:opacity-70 transition-opacity"
          >
            View All Projects →
          </Link>
        </motion.div>
      </div>
    </main>
  );
}
