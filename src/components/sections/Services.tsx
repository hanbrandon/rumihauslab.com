'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { SERVICES } from '../../constants';
import * as Icons from 'lucide-react';

const ServiceCard = ({ service, index }: { service: any; index: number }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const Icon = (Icons as any)[service.icon] || Icons.Droplets;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="relative h-48 md:h-112.5 w-full cursor-pointer"
      style={{ perspective: '1000px' }}
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <motion.div
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative w-full h-full"
      >
        {/* Front Face */}
        <div
          className="absolute inset-0 rounded-[2rem] md:rounded-[3rem] bg-white p-5 md:p-12 border border-blue-50 shadow-sm flex flex-col items-center text-center md:items-start md:text-left overflow-hidden"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div className="absolute -top-10 -right-10 w-32 h-32 md:w-40 md:h-40 bg-blue-50/50 rounded-full blur-3xl text-pure-blue" />
          <div className="relative z-10 flex flex-col items-center md:items-start h-full justify-center md:justify-start">
            <div className="mb-4 md:mb-10 inline-flex h-12 w-12 md:h-16 md:w-16 items-center justify-center rounded-xl md:rounded-2xl bg-blue-50 text-pure-blue">
              <Icon size={24} className="md:w-8 md:h-8" />
            </div>
            <h3 className="font-display text-sm md:text-3xl font-black tracking-tight text-slate-900 uppercase">
              {service.title}
            </h3>
            {/* Desktop only description on front */}
            <p className="hidden md:block mt-5 text-base font-medium leading-relaxed text-slate-500">
              {service.description}
            </p>
          </div>
        </div>

        {/* Back Face (Mobile Only Effect) */}
        <div
          className="absolute inset-0 rounded-[2rem] bg-pure-blue p-6 flex flex-col items-center justify-center text-center md:hidden shadow-2xl"
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
        >
          <p className="text-[13px] font-black text-white leading-relaxed uppercase tracking-wide">
            {service.description}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Services = () => {
  return (
    <section id="services" className="relative bg-white py-20 md:py-40 overflow-hidden">
      <div className="absolute inset-0 bg-mesh-blue opacity-40" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-10">
          <div>
            <div className="mb-4 text-[10px] font-black uppercase tracking-[0.4em] text-pure-blue text-center md:text-left">
              Our Professional Care
            </div>
            <h2 className="font-display text-4xl md:text-7xl font-black tracking-tighter text-slate-900 leading-none text-center md:text-left">
              WHAT WE <br />
              <span className="text-pure-blue drop-shadow-sm">OFFER.</span>
            </h2>
          </div>
          <p className="max-w-md text-base md:text-lg font-medium text-slate-500 text-center md:text-left">
            Our service stations provide a range of sneaker care solutions tailored to your needs.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-10">
          {SERVICES.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
