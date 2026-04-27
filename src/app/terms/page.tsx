'use client';

import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import { motion } from 'motion/react';
import { Shield, FileText, CheckCircle } from 'lucide-react';

export default function TermsPage() {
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
                <FileText size={24} />
              </div>
              <h1 className="text-5xl md:text-7xl font-display font-black tracking-tighter text-slate-900 uppercase mb-6">
                Terms of <span className="text-pure-blue">Service.</span>
              </h1>
              <p className="text-slate-400 font-bold text-xs uppercase tracking-widest leading-loose">
                Last updated: April 2026
              </p>
            </motion.div>

            <div className="space-y-16">
              <section className="space-y-6">
                <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight flex items-center gap-3">
                  <span className="text-pure-blue">01.</span> Agreement to Terms
                </h2>
                <p className="text-slate-500 font-medium leading-relaxed">
                  By accessing RumiHaus Lab, you agree to be bound by these terms of service, all
                  applicable laws and regulations, and agree that you are responsible for compliance
                  with any applicable local laws. If you do not agree with any of these terms, you
                  are prohibited from using or accessing this site.
                </p>
              </section>

              <section className="space-y-6">
                <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight flex items-center gap-3">
                  <span className="text-pure-blue">02.</span> Use License
                </h2>
                <p className="text-slate-500 font-medium leading-relaxed">
                  Permission is granted to temporarily view the materials (information or software)
                  on RumiHaus Lab's website for personal, non-commercial transitory viewing only.
                  This is the grant of a license, not a transfer of title.
                </p>
                <ul className="space-y-3">
                  {[
                    'Modify or copy the materials',
                    'Use the materials for any commercial purpose',
                    'Attempt to decompile or reverse engineer any software contained on the website',
                    'Remove any copyright or other proprietary notations',
                  ].map((item, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-3 text-xs font-bold text-slate-400 uppercase tracking-tight"
                    >
                      <CheckCircle size={14} className="text-pure-blue" />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="space-y-6">
                <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight flex items-center gap-3">
                  <span className="text-pure-blue">03.</span> Business Partners
                </h2>
                <p className="text-slate-500 font-medium leading-relaxed">
                  RumiHaus Lab acts as a directory and connection platform. We are not responsible
                  for the direct services provided by independent cleaning stations listed on our
                  platform. Each partner is responsible for their own quality of service and
                  customer relations.
                </p>
              </section>

              <section className="space-y-8 p-12 bg-slate-50 rounded-[3rem] border border-slate-100">
                <div className="flex items-center gap-4 text-slate-900">
                  <Shield size={24} className="text-pure-blue" />
                  <h3 className="font-black uppercase tracking-widest text-xs">
                    Security Protocol
                  </h3>
                </div>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest leading-loose">
                  All users must maintain the confidentiality of their administrative passcodes and
                  security credentials. Unauthorized access to the RumiHaus Lab infrastructure will
                  result in immediate termination of the license.
                </p>
              </section>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
