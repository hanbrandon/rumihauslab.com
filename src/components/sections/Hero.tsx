'use client';

import { motion } from 'motion/react';
import { Sparkles, ArrowRight } from 'lucide-react';
import Link from 'next/link';

import Image from 'next/image';

const Hero = () => {
  return (
    <section className="relative min-h-[100dvh] w-full flex items-center bg-white pt-32 pb-16 md:pt-40 md:pb-32 overflow-hidden">
      {/* Full Background Image - Responsive */}
      <div className="absolute inset-0 z-0">
        <div className="md:hidden relative h-full w-full">
          <Image
            src="/hero-mobile.png"
            alt="Premium Sneaker Care Mobile"
            placeholder="blur"
            blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg=="
            fill
            priority
            fetchPriority="high"
            className="object-cover object-center"
          />
        </div>
        <div className="hidden md:block relative h-full w-full">
          <Image
            src="/hero-desktop.png"
            alt="Premium Sneaker Care Desktop"
            placeholder="blur"
            blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg=="
            fill
            priority
            fetchPriority="high"
            className="object-cover object-center lg:object-right"
          />
        </div>
        {/* Adjusted gradient for better contrast on both versions */}
        <div className="absolute inset-0 bg-linear-to-r from-white/90 via-white/50 to-transparent lg:from-white/70" />
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-8">
        <div className="mx-auto text-center md:text-left flex flex-col items-center md:items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-6 md:mb-8 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 backdrop-blur-md px-4 md:px-5 py-2 md:py-2.5 text-[9px] md:text-[11px] font-black uppercase tracking-[0.2em] text-pure-blue shadow-lg shadow-blue-500/10"
          >
            <Sparkles size={12} className="animate-pulse" />
            <span className="hidden md:inline">Serving Los Angeles & Orange County</span>
            <span className="md:hidden">Serving LA & OC</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="mb-8 md:mb-10 font-display font-black leading-[0.95] tracking-tighter text-slate-900 text-center md:text-left drop-shadow-sm uppercase"
          >
            <span className="relative inline-block">
              <span className="sr-only">
                Professional Shoe Cleaning in Los Angeles and Orange County
              </span>
              <span className="relative z-10 md:hidden text-[14vw]">
                Beyond <br />
                <span className="text-pure-blue">Clean.</span>
              </span>
              <span className="relative z-10 hidden md:block md:text-7xl lg:text-8xl xl:text-[120px]">
                Not Just <span className="text-pure-blue">Clean.</span>
                <br />
                Transformed.
              </span>

              {/* Stamp Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.3, rotate: -45 }}
                animate={{ opacity: 1, scale: 1, rotate: -12 }}
                transition={{ type: 'spring', damping: 12, stiffness: 100, delay: 0.5 }}
                className="absolute -top-12 -right-8 md:-top-16 md:-right-24 z-0 md:z-20 w-20 h-20 md:w-28 md:h-28 rounded-full border-4 border-dashed border-pure-blue bg-white/95 backdrop-blur-sm shadow-xl flex flex-col items-center justify-center text-center font-black uppercase select-none pointer-events-none"
              >
                <span className="text-[8px] md:text-[10px] text-slate-500 font-extrabold tracking-wider leading-none">Starting</span>
                <span className="text-xl md:text-3xl text-pure-blue font-black tracking-tight leading-none my-0.5">$35</span>
                <span className="text-[7px] md:text-[8px] text-pure-blue font-bold tracking-widest leading-none">Care</span>
              </motion.div>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="mt-6 md:mt-10 max-w-xl text-md md:text-xl font-medium leading-relaxed text-slate-500"
          >
            <span className="hidden md:block">
              Find reliable local sneaker cleaning professionals near you, or grow your own cleaning
              business by joining our network.
            </span>
            <span className="md:hidden">
              Find reliable local sneaker cleaning professionals near you.
            </span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-8 md:mt-12 flex flex-row items-center gap-3 md:gap-5 w-full justify-center md:justify-start"
          >
            <Link
              href="/locations"
              className="flex-1 sm:flex-none cursor-pointer group flex items-center justify-center gap-2 md:gap-4 rounded-2xl md:rounded-3xl bg-slate-900 px-4 md:px-10 py-4 md:py-6 text-[10px] md:text-sm font-black uppercase tracking-widest text-white shadow-2xl shadow-slate-900/20 transition-all hover:bg-pure-blue"
            >
              <span className="hidden md:inline">Find a Service</span>
              <span className="md:hidden">Find Service</span>
              <ArrowRight
                size={16}
                className="hidden md:block transition-transform group-hover:translate-x-1"
              />
            </Link>
            <a
              href="tel:714-732-1810"
              className="flex-1 sm:flex-none cursor-pointer group flex items-center justify-center gap-2 md:gap-4 rounded-2xl md:rounded-3xl bg-white border-2 border-slate-100 px-4 md:px-10 py-4 md:py-6 text-[10px] md:text-sm font-black uppercase tracking-widest text-slate-900 shadow-xl transition-all hover:border-pure-blue hover:text-pure-blue"
            >
              <span className="hidden md:inline">Join as a Partner</span>
              <span className="md:hidden">Partner</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
