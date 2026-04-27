'use client';

import { Instagram, Twitter, Facebook, Mail, Droplets, MapPin, Phone } from 'lucide-react';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 py-6 md:py-24">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:grid md:grid-cols-12 gap-8 md:gap-20 md:items-center">
          <div className="md:col-span-4 text-center md:text-left">
            <div className="text-sm font-black text-slate-900 mb-1 md:mb-4 uppercase tracking-tighter">
              RumiHaus <span className="text-blue-700">Lab.</span>
            </div>
            <p className="hidden md:block max-w-xs mx-auto md:mx-0 text-slate-600 font-semibold leading-relaxed">
              Connecting you with trusted local sneaker cleaning professionals in Southern
              California.
            </p>
          </div>

          <div className="md:col-span-4 flex justify-center gap-6 md:gap-10">
            <div className="flex flex-col gap-2 md:gap-6 items-center md:items-start text-center">
              <div className="hidden md:block text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">
                Contact Information
              </div>
              <ul className="flex flex-col md:flex-col gap-2 md:space-y-4 text-[11px] md:text-sm font-bold text-slate-700">
                <li className="flex items-center gap-2 group/item">
                  <Phone size={14} className="text-blue-700" />
                  <a href="tel:714-732-1810" className="hover:text-blue-700 transition-colors">
                    714-732-1810
                  </a>
                </li>
                <li className="flex items-center gap-2 group/item">
                  <Mail size={14} className="text-blue-700" />
                  <a
                    href="mailto:rumihaus209@gmail.com"
                    className="hover:text-blue-700 transition-colors"
                  >
                    rumihaus209@gmail.com
                  </a>
                </li>
                <li className="hidden md:flex items-center gap-2">
                  <MapPin size={14} className="text-blue-700" />
                  Los Angeles & OC
                </li>
              </ul>
            </div>
          </div>

          <div className="md:col-span-4 flex flex-col items-center md:items-end gap-10">
            <div className="flex gap-4">
              {[
                { Icon: Instagram, label: 'Instagram' },
                { Icon: Twitter, label: 'Twitter' },
                { Icon: Facebook, label: 'Facebook' },
              ].map(({ Icon, label }, i) => (
                <Link
                  key={i}
                  href="#"
                  aria-label={label}
                  className="flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-blue-700 hover:text-white transition-all shadow-sm"
                >
                  <Icon size={18} />
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 md:mt-24 border-t border-slate-200 pt-6 md:pt-12 flex flex-col md:flex-row items-center justify-between gap-4 md:gap-8">
          <div className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-slate-600">
            © 2026 RumiHaus <span className="text-blue-700">Lab.</span>
          </div>

          <div className="flex gap-6 md:gap-10 text-[9px] md:text-[10px] font-black uppercase tracking-widest text-slate-600">
            <Link href="/terms" className="hover:text-blue-700 transition-colors">
              Terms
            </Link>
            <Link href="/privacy" className="hover:text-blue-700 transition-colors">
              Privacy
            </Link>
          </div>

          <div className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-slate-600">
            developed by{' '}
            <a
              href="https://gawoori.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-900 hover:text-blue-700 font-black decoration-blue-700 underline underline-offset-4 decoration-2"
            >
              GAWOORI.COM
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
