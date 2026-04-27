'use client';

import { motion } from 'motion/react';
import { Plus } from 'lucide-react';

import Image from 'next/image';

const Showcase = () => {
  return (
    <section className="relative bg-white py-12 md:py-40 overflow-hidden">
      {/* Background Sprays */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-blue-50/60 rounded-full blur-[120px]" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="grid gap-10 md:gap-24 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-12 mb-6 md:mb-10 text-center">
            <h2 className="font-display font-black tracking-tighter text-slate-900 leading-[0.8] mb-6 md:mb-12 uppercase">
              <span className="md:hidden text-[13vw]">
                Beyond <br />
                <span className="text-pure-blue italic">Clean.</span>
              </span>
              <span className="hidden md:block text-5xl md:text-8xl">
                NOT JUST CLEAN. <br />
                <span className="text-pure-blue italic drop-shadow-sm">TRANSFORMED.</span>
              </span>
            </h2>
          </div>

          <div className="lg:col-span-7 relative">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative aspect-square overflow-hidden rounded-4xl bg-blue-50/30 soft-shadow border border-blue-50"
            >
              <div className="relative h-full w-full overflow-hidden rounded-[2.5rem]">
                <Image
                  src="/showcase.png"
                  alt="Transformation Results"
                  fill
                  sizes="(max-width: 768px) 100vw, 58vw"
                  className="object-cover transition-all duration-1000"
                />
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-5">
            <div className="max-w-md">
              <h3 className="mb-6 text-4xl font-black tracking-tighter text-slate-900">
                Resurrected from <br /> the archives.
              </h3>
              <p className="mb-12 text-lg font-medium leading-relaxed text-slate-500">
                We handle materials with surgeon-like precision. This archive restoration involved
                deep-tissue fiber softening and pH-balanced stain removal.
              </p>

              <div className="grid grid-cols-2 gap-12 border-t border-slate-100 pt-10">
                <div>
                  <div className="text-4xl font-black text-slate-900 tracking-tighter">
                    99<span className="text-pure-blue">.9%</span>
                  </div>
                  <div className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mt-2">
                    Organic Purity
                  </div>
                </div>
                <div>
                  <div className="text-4xl font-black text-slate-900 tracking-tighter">
                    03<span className="text-pure-blue">d</span>
                  </div>
                  <div className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mt-2">
                    Max Wait Time
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Showcase;
