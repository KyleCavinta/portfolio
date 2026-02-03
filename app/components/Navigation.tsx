'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { MENU_ITEMS } from '@/app/constants/navigation';
import { useTheme } from '@/app/context/ThemeContext';

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-6 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold hover:opacity-70 hover:scale-105 transition-all duration-300 cursor-pointer">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M20 5L35 15V25L20 35L5 25V15L20 5Z" stroke="currentColor" strokeWidth="2" fill="none"/>
            <circle cx="20" cy="20" r="5" fill="currentColor"/>
          </svg>
        </Link>
        
        <div className="flex items-center gap-6">
          <button
            onClick={toggleTheme}
            className="p-2 hover:opacity-70 hover:scale-110 transition-all duration-300 cursor-pointer flex-shrink-0"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex flex-col gap-1 hover:opacity-70 hover:scale-110 transition-all duration-300 cursor-pointer flex-shrink-0"
            aria-label="Menu"
          >
            <div className="w-6 h-6 grid grid-cols-3 gap-1">
              <div className="w-1.5 h-1.5 bg-[var(--foreground)] rounded-full"></div>
              <div className="w-1.5 h-1.5 bg-[var(--foreground)] rounded-full"></div>
              <div className="w-1.5 h-1.5 bg-[var(--foreground)] rounded-full"></div>
              <div className="w-1.5 h-1.5 bg-[var(--foreground)] rounded-full"></div>
              <div className="w-1.5 h-1.5 bg-[var(--foreground)] rounded-full"></div>
              <div className="w-1.5 h-1.5 bg-[var(--foreground)] rounded-full"></div>
              <div className="w-1.5 h-1.5 bg-[var(--foreground)] rounded-full"></div>
              <div className="w-1.5 h-1.5 bg-[var(--foreground)] rounded-full"></div>
              <div className="w-1.5 h-1.5 bg-[var(--foreground)] rounded-full"></div>
            </div>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[var(--background)]"
          >
            {/* Menu Content */}
            <div className="flex flex-col justify-center h-full px-8 md:px-16 lg:px-24 max-w-4xl ml-auto mr-auto lg:ml-32 xl:ml-48">
              <div className="space-y-4">
                {MENU_ITEMS.map((item, index) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 + 0.2, duration: 0.5 }}
                    className="flex items-baseline gap-6 group"
                  >
                    <span className="text-xs text-gray-500 font-mono">
                      0{index + 1} 0{index + 1} 0{index + 1}
                    </span>
                    <Link
                      href={item.href}
                      onClick={() => setIsMenuOpen(false)}
                      className="text-4xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tight hover:opacity-70 transition-all duration-300 cursor-pointer"
                      style={{ color: 'var(--foreground)' }}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
              </div>

              {/* Social Links Footer */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="flex gap-6 mt-16 text-sm"
              >
                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:opacity-70 transition-opacity"
                >
                  <span>↗</span> instagram
                </a>
                <a
                  href="https://github.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:opacity-70 transition-opacity"
                >
                  <span>↗</span> github
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
