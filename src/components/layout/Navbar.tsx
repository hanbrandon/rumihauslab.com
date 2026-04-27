'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import Link from 'next/link';
import { Droplets, User } from 'lucide-react';
import { useState, useEffect } from 'react';

const Navbar = () => {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    return scrollY.on('change', (latest) => {
      setIsScrolled(latest > 20);
    });
  }, [scrollY]);

  const navScale = useTransform(scrollY, [0, 50], [1, 0.98]);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 md:pt-8 px-4 md:px-6 transition-all duration-500">
      <motion.header
        style={{ scale: navScale }}
        className={`flex w-full max-w-7xl items-center justify-between rounded-3xl border transition-all duration-500 ${
          isScrolled
            ? 'glass-light py-2 md:py-3 px-4 md:px-8 soft-shadow'
            : 'border-transparent bg-transparent py-2 md:py-4 px-2 md:px-4'
        }`}
      >
        {/* Brand */}
        <Link href="/" className="cursor-pointer flex items-start gap-2 group">
          <div className="flex flex-col">
            <span className="text-sm md:text-2xl font-display font-extrabold tracking-tight text-slate-900 uppercase leading-tight md:leading-none flex flex-col md:flex-row">
              <span>RumiHaus</span>
              <span className="text-pure-blue md:ml-2">Lab.</span>
            </span>
            <span className="mt-1 text-[8px] font-black uppercase tracking-[0.04em] text-slate-400 leading-none hidden md:block">
              Professional Cleaning & Restoration
            </span>
          </div>
        </Link>

        {/* Minimalist Nav - Hidden items as requested */}
        <nav className="hidden items-center gap-12 md:flex">
          {/* Menu items removed per user request */}
        </nav>

        <div className="flex items-center gap-6">
          <Link
            href="/locations"
            className="cursor-pointer rounded-xl md:rounded-2xl bg-slate-900 px-4 md:px-8 py-2.5 md:py-3.5 text-[10px] md:text-xs font-black uppercase tracking-widest text-white shadow-2xl shadow-slate-900/10 transition-all hover:bg-pure-blue hover:-translate-y-0.5 active:translate-y-0"
          >
            Find Service
          </Link>
        </div>
      </motion.header>
    </div>
  );
};

export default Navbar;
