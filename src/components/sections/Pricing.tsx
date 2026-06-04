'use client';

import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import Image from 'next/image';
import { PRICING_PLANS } from '../../constants';

const PricingCard = ({
  plan,
  index,
}: {
  plan: (typeof PRICING_PLANS)[number];
  index: number;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="relative group h-full"
    >
      <div
        className={`relative overflow-hidden rounded-[1.5rem] md:rounded-[2.5rem] border transition-all duration-500 h-full ${plan.popular
            ? 'border-pure-blue/30 shadow-xl shadow-blue-500/10 hover:shadow-2xl hover:shadow-blue-500/15'
            : 'border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/50'
          } bg-white`}
      >
        {/* MOST POPULAR Badge - inside card for proper clipping */}
        {plan.popular && (
          <div className="absolute top-0 right-4 md:right-6 z-20">
            <div className="bg-pure-blue text-white text-[9px] md:text-[10px] font-black uppercase tracking-[0.15em] px-3 md:px-4 py-1.5 md:py-2 rounded-b-lg shadow-lg shadow-blue-500/30">
              Most Popular
            </div>
          </div>
        )}

        <div className="flex flex-col md:flex-row items-stretch h-full">
          {/* Content Side */}
          <div className="flex-1 p-6 md:p-10 lg:p-12">
            <h3 className="font-display text-lg md:text-2xl font-black uppercase tracking-tight text-slate-900">
              {plan.title}
            </h3>

            {/* Price */}
            <div className="mt-4 md:mt-6 flex items-baseline gap-1">
              <span className="text-pure-blue text-sm md:text-lg font-black">$</span>
              <span className="font-display text-5xl md:text-7xl font-black tracking-tighter text-pure-blue leading-none">
                {plan.price}
              </span>
            </div>

            {/* Divider */}
            <div className="mt-4 md:mt-6 w-8 h-0.5 bg-pure-blue/30 rounded-full" />

            {/* Description */}
            <p className="mt-4 md:mt-6 text-sm md:text-base font-medium text-slate-500 leading-relaxed max-w-xs">
              {plan.description}
            </p>

            {/* Features */}
            <ul className="mt-6 md:mt-8 space-y-2.5 md:space-y-3">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2.5 md:gap-3">
                  <div className="flex-shrink-0 w-4 h-4 md:w-5 md:h-5 rounded-full bg-blue-50 flex items-center justify-center">
                    <Check size={10} className="text-pure-blue md:w-3 md:h-3" />
                  </div>
                  <span className="text-xs md:text-sm font-semibold text-slate-600">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Image Side */}
          <div className="relative w-full md:w-[280px] lg:w-[340px] h-48 md:h-auto flex-shrink-0">
            <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-l from-blue-50/80 to-transparent z-10" />
            <Image
              src={plan.image}
              alt={`${plan.title} sneaker service`}
              fill
              sizes="(max-width: 768px) 100vw, 340px"
              className="object-cover object-center"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Pricing = () => {
  return (
    <section id="pricing" className="relative bg-white py-20 md:py-40 overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-blue-50/40 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-50/30 rounded-full blur-[120px]" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        {/* Section Header */}
        <div className="mb-12 md:mb-20 text-center">
          <div className="mb-4 text-[10px] font-black uppercase tracking-[0.4em] text-pure-blue">
            Simple Pricing
          </div>
          <h2 className="font-display text-4xl md:text-7xl font-black tracking-tighter text-slate-900 leading-none">
            CHOOSE YOUR <br />
            <span className="text-pure-blue drop-shadow-sm">PLAN.</span>
          </h2>
          <p className="mt-6 max-w-md text-base md:text-lg font-medium text-slate-500 mx-auto">
            Transparent pricing with no hidden fees. Pick the care level that suits your kicks.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8  mx-auto">
          {PRICING_PLANS.map((plan, index) => (
            <PricingCard key={plan.id} plan={plan} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
