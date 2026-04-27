'use client';

import { motion } from 'motion/react';
import { Search, Phone, Store, Sparkles } from 'lucide-react';

const steps = [
  {
    title: 'Find a Location',
    description: 'Browse nearby sneaker cleaning service stations in LA & OC.',
    icon: Search,
  },
  {
    title: 'Contact the Service',
    description: 'Call or reach out directly to the provider to confirm details.',
    icon: Phone,
  },
  {
    title: 'Drop Off or Schedule',
    description: 'Visit the store or arrange a convenient service time for pick-up.',
    icon: Store,
  },
  {
    title: 'Get Your Shoes Cleaned',
    description: 'Enjoy fresh, clean sneakers without the hassle of doing it yourself.',
    icon: Sparkles,
  },
];

import Image from 'next/image';

const HowItWorks = () => {
  return (
    <section id="process" className="bg-clean-gray py-12 md:py-48 relative overflow-hidden">
      {/* Background Sprays */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-100/40 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-sky-100/30 rounded-full blur-[100px]" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="text-center mb-12 md:mb-32">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="mb-6 text-[11px] font-black uppercase tracking-[0.4em] text-pure-blue"
          >
            Seamless Process
          </motion.div>
          <h2 className="font-display text-5xl md:text-[6vw] font-black tracking-tighter text-slate-900 leading-none">
            HOW IT <br />
            <span className="text-pure-blue italic">WORKS.</span>
          </h2>
        </div>

        <div className="grid gap-12 relative">
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-blue-100/50 hidden lg:block -translate-y-1/2" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="group flex flex-col items-center text-center p-6 md:p-10 rounded-[3rem] bg-white border border-blue-50 transition-all hover:soft-shadow hover:border-blue-100"
              >
                <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-3xl bg-blue-50 text-pure-blue transition-all group-hover:bg-pure-blue group-hover:text-white group-hover:rotate-10 group-hover:shadow-lg group-hover:shadow-blue-200">
                  <step.icon size={36} strokeWidth={1.5} />
                </div>
                <h3 className="mb-4 text-xl font-black tracking-tight text-slate-900">
                  {step.title}
                </h3>
                <p className="text-sm font-medium leading-relaxed text-slate-500">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Process Image */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mt-12 md:mt-32 relative mx-auto w-full aspect-21/9 overflow-hidden rounded-4xl soft-shadow p-2 bg-blue-50/50"
        >
          <div className="relative h-full w-full overflow-hidden rounded-[2.5rem]">
            <Image
              src="/process.png"
              alt="Seamless Sneaker Care"
              fill
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-blue-100 opacity-20 mix-blend-multiply" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;
