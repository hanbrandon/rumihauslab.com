'use client';

export const dynamic = 'force-dynamic';

import { ReactNode, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { account } from '../../lib/appwrite';
import { motion, AnimatePresence } from 'motion/react';
import { Activity, MapPin, Users, LayoutDashboard, LogOut, Loader2 } from 'lucide-react';
import Link from 'next/link';

import { databases } from '../../lib/appwrite';

const DatabaseID = process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID || '';
const UsersCollectionID = process.env.NEXT_PUBLIC_APPWRITE_USERS_COLLECTION_ID || '';

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const router = useRouter();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    const checkSession = async () => {
      try {
        const session = await account.get();

        // Fetch user role from database
        if (DatabaseID && UsersCollectionID) {
          try {
            const profile = await databases.getDocument(DatabaseID, UsersCollectionID, session.$id);
            if (profile.role !== 'ADMIN') {
              console.warn('Unauthorized access attempt by non-ADMIN user.');
              router.push('/');
              return;
            }
          } catch (docError: any) {
            console.error('Profile document not found:', docError.message);
            // If profile doesn't exist in DB, treat as unauthorized
            await account.deleteSession('current');
            router.push('/login?error=profile_missing');
            return;
          }
        }

        setUser(session);
        setLoading(false);
      } catch (error) {
        console.error('Session check failed or unauthorized:', error);
        router.push('/login');
      }
    };

    checkSession();
  }, [router]);

  const handleLogout = async () => {
    try {
      await account.deleteSession('current');
      router.push('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white">
        <Loader2 className="animate-spin text-pure-blue" size={40} />
      </div>
    );
  }

  const NavContent = () => (
    <>
      <div className="mb-12">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-xl font-display font-black tracking-tight text-slate-900 uppercase">
            RumiHaus <span className="text-pure-blue">Lab.</span>
          </span>
        </Link>
        <div className="mt-2 text-[10px] font-black uppercase tracking-widest text-slate-400">
          Control Center
        </div>
      </div>

      <nav className="flex-1 space-y-2">
        {[
          { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
          { href: '/dashboard/locations', label: 'Stations', icon: MapPin },
          { href: '/dashboard/users', label: 'Users', icon: Users },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setIsSidebarOpen(false)}
            className="flex items-center gap-4 px-6 py-4 rounded-2xl text-[12px] font-black uppercase tracking-widest text-slate-400 hover:bg-slate-50 hover:text-pure-blue transition-all"
          >
            <item.icon size={18} />
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="pt-8 border-t border-slate-100">
        <div className="mb-6 flex items-center gap-4 px-4 text-left">
          <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-pure-blue font-black uppercase shrink-0">
            {user?.name?.[0] || 'A'}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[11px] font-black text-slate-900 truncate uppercase tracking-tight">
              {user?.name}
            </div>
            <div className="text-[9px] font-bold text-slate-400 truncate uppercase mt-0.5">
              {user?.email}
            </div>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="cursor-pointer w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-[12px] font-black uppercase tracking-widest text-red-500 bg-red-50/50 hover:bg-red-50 transition-all text-left"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </>
  );

  return (
    <div className="flex min-h-screen bg-slate-50 relative">
      {/* Mobile Header */}
      <header className="md:hidden fixed top-0 left-0 right-0 h-16 bg-white/80 backdrop-blur-md border-b border-slate-100 z-30 px-6 flex items-center justify-between">
        <Link
          href="/"
          className="text-sm font-display font-black tracking-tighter text-slate-900 uppercase"
        >
          Rumi <span className="text-pure-blue">Lab.</span>
        </Link>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 text-slate-900">
          {isSidebarOpen ? (
            <LogOut size={24} className="rotate-180" />
          ) : (
            <div className="space-y-1">
              <div className="w-6 h-0.5 bg-black" />
              <div className="w-4 h-0.5 bg-black" />
              <div className="w-6 h-0.5 bg-black" />
            </div>
          )}
        </button>
      </header>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="md:hidden fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="md:hidden fixed inset-y-0 left-0 w-[280px] bg-white z-50 flex flex-col p-8 shadow-2xl"
            >
              <NavContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-80 bg-white border-r border-slate-100 flex-col p-8 fixed h-full z-20">
        <NavContent />
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-80 p-6 md:p-12 pt-24 md:pt-12">{children}</main>
    </div>
  );
}
