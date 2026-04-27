'use client';

export const dynamic = 'force-dynamic';

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  MapPin,
  Users,
  Database,
  Activity,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Droplets,
} from 'lucide-react';
import { databases } from '../../lib/appwrite';

const DatabaseID = process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID || '';
const StationsCollectionID = process.env.NEXT_PUBLIC_APPWRITE_COLLECTION_ID || '';
const UsersCollectionID = process.env.NEXT_PUBLIC_APPWRITE_USERS_COLLECTION_ID || '';

const DashboardHome = () => {
  const [stationsCount, setStationsCount] = useState<number | string>('--');
  const [usersCount, setUsersCount] = useState<number | string>('--');
  const [loading, setLoading] = useState(true);

  const fetchMetrics = async () => {
    if (!DatabaseID) {
      setLoading(false);
      return;
    }
    try {
      // Fetch Stations
      if (StationsCollectionID) {
        const stationsRes = await databases.listDocuments(DatabaseID, StationsCollectionID);
        setStationsCount(stationsRes.total);
      }

      // Fetch Users
      if (UsersCollectionID) {
        const usersRes = await databases.listDocuments(DatabaseID, UsersCollectionID);
        setUsersCount(usersRes.total);
      } else {
        setUsersCount(0); // Fallback if no collection defined
      }
    } catch (error) {
      console.error('Fetch metrics error:', error);
      if (stationsCount === '--') setStationsCount('!');
      if (usersCount === '--') setUsersCount('!');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMetrics();
  }, []);

  const stats = [
    {
      label: 'Laboratory Stations',
      value: stationsCount.toString(),
      icon: MapPin,
      color: 'text-blue-500',
      bg: 'bg-blue-50',
    },
    {
      label: 'Verified Users',
      value: usersCount.toString(),
      icon: Users,
      color: 'text-emerald-500',
      bg: 'bg-emerald-50',
    },
  ];

  return (
    <div className="space-y-12">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="font-display text-3xl md:text-5xl font-black tracking-tight text-slate-900 mb-2 uppercase">
            LAB <span className="text-pure-blue">OVERVIEW.</span>
          </h1>
          <p className="text-slate-400 font-bold text-sm uppercase tracking-widest">
            Real-time analytics and laboratory nodes
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white p-10 rounded-[3rem] border border-slate-100 soft-shadow flex items-center justify-between"
          >
            <div>
              <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">
                {stat.label}
              </div>
              <div className="text-5xl font-display font-black text-slate-900">
                {loading && stat.label.includes('Stations') ? (
                  <RefreshCw className="animate-spin text-slate-100" size={32} />
                ) : (
                  stat.value
                )}
              </div>
            </div>
            <div
              className={`h-20 w-20 ${stat.bg} ${stat.color} rounded-3xl flex items-center justify-center`}
            >
              <stat.icon size={36} />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default DashboardHome;
