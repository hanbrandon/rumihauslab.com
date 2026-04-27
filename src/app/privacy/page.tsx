'use client';

import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import { motion } from 'motion/react';
import { Lock, Eye, ShieldCheck } from 'lucide-react';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />

      <main className="flex-1 pt-48 pb-32">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-16"
            >
              <div className="h-12 w-12 bg-blue-50 text-pure-blue rounded-2xl flex items-center justify-center mb-6">
                <Lock size={24} />
              </div>
              <h1 className="text-5xl md:text-7xl font-display font-black tracking-tighter text-slate-900 uppercase mb-6">
                Privacy <span className="text-pure-blue">Policy.</span>
              </h1>
              <p className="text-slate-400 font-bold text-xs uppercase tracking-widest leading-loose">
                Protection Protocol v1.4 | Updated: April 2026
              </p>
            </motion.div>

            <div className="space-y-16">
              <section className="space-y-6">
                <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight flex items-center gap-3">
                  <span className="text-pure-blue">01.</span> Information Collection
                </h2>
                <p className="text-slate-500 font-medium leading-relaxed">
                  We collect information necessary to provide and improve our connection services.
                  This includes personal identification (Name, email, phone) provided during
                  registration and service partner onboarding.
                </p>
              </section>

              <section className="space-y-6">
                <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight flex items-center gap-3">
                  <span className="text-pure-blue">02.</span> Data Usage
                </h2>
                <p className="text-slate-500 font-medium leading-relaxed">
                  Your data is exclusively used to:
                </p>
                <div className="grid gap-4 md:grid-cols-2">
                  {[
                    { icon: <Eye size={16} />, text: 'Display service locations' },
                    { icon: <ShieldCheck size={16} />, text: 'Verify admin identity' },
                    { icon: <Lock size={16} />, text: 'Secure account access' },
                    { icon: <ShieldCheck size={16} />, text: 'Optimize user experience' },
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-4 p-5 bg-slate-50 rounded-2xl border border-slate-100"
                    >
                      <div className="text-pure-blue">{item.icon}</div>
                      <span className="text-[11px] font-bold text-slate-900 uppercase tracking-tight">
                        {item.text}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              <section className="space-y-6">
                <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight flex items-center gap-3">
                  <span className="text-pure-blue">03.</span> Infrastructure Security
                </h2>
                <p className="text-slate-500 font-medium leading-relaxed">
                  We implement robust technical and organizational measures to protect your personal
                  information through our Appwrite-powered backend infrastructure, ensuring top-tier
                  encryption and data integrity.
                </p>
              </section>

              <section className="mt-16 p-12 bg-slate-900 rounded-[3rem] text-white">
                <h3 className="text-xl font-black uppercase tracking-tight mb-4">
                  Contact Privacy Officer
                </h3>
                <p className="text-slate-400 font-medium leading-relaxed mb-8">
                  If you have questions about this policy or our data practices, please reach out to
                  our synchronization team.
                </p>
                <a
                  href="mailto:rumihaus209@gmail.com"
                  className="inline-block px-8 py-4 bg-pure-blue rounded-xl text-xs font-black uppercase tracking-widest hover:bg-white hover:text-pure-blue transition-all"
                >
                  Contact Support
                </a>
              </section>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
