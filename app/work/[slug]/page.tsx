'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useState } from 'react';
import AnimatedBackground from '../../components/AnimatedBackground';
import ImageLightbox from '../../components/ImageLightbox';
import { PROJECTS } from '@/app/constants/projects';

export default function ProjectDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const project = PROJECTS.find(p => p.slug === slug);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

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
          <div className="flex flex-wrap gap-8 text-sm text-gray-400 mb-8">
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
          
          {/* Visit Website Button */}
          {project.website && (
            <motion.a
              href={project.website}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/40 rounded-full transition-all duration-300 cursor-pointer backdrop-blur-sm"
            >
              <span className="font-medium">Visit Website</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </motion.a>
          )}
        </motion.div>

        {/* Hero Image */}
        {project.image && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-16 rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
          >
            <img 
              src={project.image} 
              alt={project.title}
              className="w-full h-auto object-cover"
            />
          </motion.div>
        )}

        {/* Image Gallery */}
        {project.images && project.images.length > 0 && (
          <>
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="mb-16"
            >
              <h2 className="text-3xl font-bold mb-6 uppercase">Gallery</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {project.images.map((image, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    className="rounded-xl overflow-hidden border border-white/10 shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer group"
                    onClick={() => {
                      setCurrentImageIndex(index);
                      setLightboxOpen(true);
                    }}
                  >
                    <div className="relative">
                      <img 
                        src={image} 
                        alt={`${project.title} - Image ${index + 1}`}
                        className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                        <svg className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                        </svg>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.section>

            {/* Lightbox */}
            {lightboxOpen && (
              <ImageLightbox
                images={project.images}
                currentIndex={currentImageIndex}
                onClose={() => setLightboxOpen(false)}
                onNext={() => setCurrentImageIndex((prev) => (prev + 1) % project.images!.length)}
                onPrev={() => setCurrentImageIndex((prev) => (prev - 1 + project.images!.length) % project.images!.length)}
              />
            )}
          </>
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
