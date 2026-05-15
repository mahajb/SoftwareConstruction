"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled ? "bg-[#0b0b0b]/90 backdrop-blur-md border-b border-white/10 py-4" : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <Link href="/" className="text-2xl font-black tracking-tighter text-white">
            NOMAD
          </Link>

          {}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/fleet" className="text-white/80 hover:text-white transition-colors text-sm font-medium tracking-wide">FLEET</Link>
            <Link href="/trip-mode" className="text-white/80 hover:text-white transition-colors text-sm font-medium tracking-wide">TRIP MODE</Link>
            <Link href="/about" className="text-white/80 hover:text-white transition-colors text-sm font-medium tracking-wide">ABOUT</Link>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <Link href="/auth/login" className="text-white/80 hover:text-white transition-colors text-sm font-medium tracking-wide">
              LOGIN
            </Link>
            <Link href="/auth/register" className="bg-white text-[#0b0b0b] px-6 py-2 rounded-full text-sm font-bold tracking-wide hover:scale-105 transition-transform">
              SIGN UP
            </Link>
          </div>

          {}
          <button 
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>
      </nav>

      {}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-[#0b0b0b] flex flex-col items-center justify-center space-y-8"
          >
            <Link onClick={() => setMobileMenuOpen(false)} href="/" className="text-3xl font-black tracking-tighter text-white">HOME</Link>
            <Link onClick={() => setMobileMenuOpen(false)} href="/fleet" className="text-3xl font-black tracking-tighter text-white">FLEET</Link>
            <Link onClick={() => setMobileMenuOpen(false)} href="/trip-mode" className="text-3xl font-black tracking-tighter text-white">TRIP MODE</Link>
            <Link onClick={() => setMobileMenuOpen(false)} href="/auth/login" className="text-xl font-medium tracking-wide text-white/60">LOGIN</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
