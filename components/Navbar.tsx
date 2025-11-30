"use client";

import React, { useEffect, useState } from "react";
import { useTheme } from "next-themes";

export default function Navbar() {
  const { theme, setTheme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);

  // avoid hydration mismatch — don't render until mounted
  useEffect(() => setMounted(true), []);

  const currentTheme = theme === "system" ? systemTheme : theme;

  if (!mounted) {
    // render a small placeholder (so SSR/CSR mismatch is avoided)
    return (
      <nav className="fixed top-0 w-full z-40">
        <div className="max-w-6xl mx-auto px-5 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">Haresh.dev</h1>
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-gray-200 dark:bg-gray-700" />
          </div>
        </div>
      </nav>
    );
  }

  return (
    <nav className="fixed top-0 w-full z-40 backdrop-blur-lg bg-white/60 dark:bg-gray-900/60 border-b border-black/5 dark:border-white/5">
      <div className="max-w-6xl mx-auto px-5 py-3 flex justify-between items-center">
        <a href="#home" className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-pink-500 text-transparent bg-clip-text">
          Haresh.dev
        </a>

        <div className="hidden md:flex gap-8 text-sm">
          <a href="#home" className="hover:text-indigo-500">Home</a>
          <a href="#tech" className="hover:text-indigo-500">Tech Stack</a>
          <a href="#projects" className="hover:text-indigo-500">Projects</a>
          <a href="#contact" className="hover:text-indigo-500">Contact</a>
        </div>

        <div className="flex items-center gap-3">
          {/* Theme toggle */}
          <button
            onClick={() =>
              setTheme(currentTheme === "dark" ? "light" : "dark")
            }
            aria-label="Toggle Dark Mode"
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            title="Toggle theme"
          >
            {currentTheme === "dark" ? (
              // Sun (light) icon
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v2m0 14v2m9-9h-2M5 12H3m15.36 6.36-1.42-1.42M7.05 6.05 5.64 4.64m12.02 0-1.41 1.41M7.05 17.95l-1.41 1.41" />
                <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" fill="currentColor" />
              </svg>
            ) : (
              // Moon (dark) icon
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
              </svg>
            )}
          </button>

          {/* Mobile hamburger */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="md:hidden p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            aria-label="Toggle menu"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* mobile menu */}
      {open && (
        <div className="md:hidden bg-white/80 dark:bg-gray-900/80 backdrop-blur p-5 space-y-3 border-t border-black/5 dark:border-white/5">
          <a href="#home" className="block" onClick={() => setOpen(false)}>Home</a>
          <a href="#tech" className="block" onClick={() => setOpen(false)}>Tech Stack</a>
          <a href="#experience" className="block" onClick={() => setOpen(false)}>Experience</a>
          <a href="#projects" className="block" onClick={() => setOpen(false)}>Projects</a>
          <a href="#contact" className="block" onClick={() => setOpen(false)}>Contact</a>
        </div>
      )}
    </nav>
  );
}
