'use client';

import React, { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import { motion, AnimatePresence } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';

export const ThemeToggle: React.FC = () => {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  // Avoid hydration mismatch
  if (!mounted) {
    return (
      <div className="w-16 h-8 rounded-full bg-gray-200 dark:bg-gray-700" />
    );
  }

  const isDark = theme === 'dark';

  const toggleTheme = () => {
    setTheme(isDark ? 'light' : 'dark');
  };

  return (
    <button
      onClick={toggleTheme}
      className="relative w-16 h-8 rounded-full p-1 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-blue-400 shadow-inner"
      style={{
        background: isDark 
          ? 'linear-gradient(to right, #1e293b, #334155)' 
          : 'linear-gradient(to right,rgb(195, 233, 249),rgb(255, 255, 255))',
      }}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={isDark}
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 rounded-full overflow-hidden pointer-events-none">
        <AnimatePresence mode="wait">
          {!isDark && (
            <motion.div
              key="clouds"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 0.3, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0"
            >
              <div className="absolute top-1 left-2 w-1.5 h-1.5 bg-white rounded-full opacity-60" />
              <div className="absolute top-2 right-3 w-1 h-1 bg-white rounded-full opacity-40" />
            </motion.div>
          )}
          {isDark && (
            <motion.div
              key="stars"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0"
            >
              <div className="absolute top-1.5 left-3 w-0.5 h-0.5 bg-yellow-200 rounded-full" />
              <div className="absolute top-3 left-1.5 w-0.5 h-0.5 bg-yellow-200 rounded-full" />
              <div className="absolute top-2 right-2 w-0.5 h-0.5 bg-yellow-200 rounded-full" />
              <div className="absolute top-4 right-4 w-0.5 h-0.5 bg-yellow-200 rounded-full" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Toggle switch knob */}
      <motion.div
        className="relative w-6 h-6 rounded-full flex items-center justify-center shadow-lg z-10"
        style={{
          background: isDark
            ? 'linear-gradient(to bottom right, #1e293b, #475569)'
            : 'linear-gradient(to bottom right, #fef3c7, #fbbf24)',
        }}
        animate={{
          x: isDark ? 32 : 0,
        }}
        transition={{
          type: 'spring',
          stiffness: 500,
          damping: 30,
        }}
      >
        <AnimatePresence mode="wait">
          {isDark ? (
            <motion.div
              key="moon"
              initial={{ rotate: -180, opacity: 0, scale: 0 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              exit={{ rotate: 180, opacity: 0, scale: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              <Moon className="w-4 h-4 text-slate-200" />
            </motion.div>
          ) : (
            <motion.div
              key="sun"
              initial={{ rotate: 180, opacity: 0, scale: 0 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              exit={{ rotate: -180, opacity: 0, scale: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              <Sun className="w-4 h-4 text-yellow-600" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Screen reader text */}
      <span className="sr-only">
        {isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      </span>
    </button>
  );
};
