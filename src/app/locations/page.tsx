'use client';

import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  MapPin,
  Phone,
  SlidersHorizontal,
  ChevronDown,
  Navigation2,
  ListFilter,
  Loader2,
} from 'lucide-react';
import { databases } from '../../lib/appwrite';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';

const DatabaseID = process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID || '';
const StationsID = process.env.NEXT_PUBLIC_APPWRITE_COLLECTION_ID || '';

const LocationsPage = () => {
  const [stations, setStations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Grouped location chips
  const locations = ['All Districts', 'Los Angeles County', 'Orange County'];
  const [selectedLocation, setSelectedLocation] = useState('All Districts');

  useEffect(() => {
    const fetchStations = async () => {
      try {
        if (DatabaseID && StationsID) {
          const response = await databases.listDocuments(DatabaseID, StationsID);
          setStations(response.documents);
        }
      } catch (error) {
        console.error('Error fetching stations:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStations();
  }, []);

  const formatPhoneNumber = (phone: string) => {
    if (!phone) return '';
    const cleaned = phone.replace(/\D/g, '');

    // 10 digits: (714) 732-1810
    if (cleaned.length === 10) {
      return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
    }
    // 7 digits: 732-1810
    if (cleaned.length === 7) {
      return `${cleaned.slice(0, 3)}-${cleaned.slice(3)}`;
    }
    // Other lengths: Just add hyphens progressively
    if (cleaned.length > 0) {
      const parts = [];
      if (cleaned.length > 3) parts.push(cleaned.slice(0, 3));
      if (cleaned.length > 6) {
        parts.push(cleaned.slice(3, 6));
        parts.push(cleaned.slice(6));
      } else if (cleaned.length > 3) {
        parts.push(cleaned.slice(3));
      } else {
        parts.push(cleaned);
      }
      return parts.length > 1 ? parts.join('-') : cleaned;
    }
    return phone;
  };

  const getGoogleMapsUrl = (address: string) => {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
  };

  const filteredStations = useMemo(() => {
    return stations
      .filter((station) => {
        const matchesSearch =
          station.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          station.address?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          station.location?.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesLocation =
          selectedLocation === 'All Districts' || station.location === selectedLocation;

        return matchesSearch && matchesLocation;
      })
      .sort((a, b) => (a.name || '').localeCompare(b.name || ''));
  }, [searchQuery, selectedLocation, stations]);

  const locationsSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': 'https://rumihauslab.com/locations#page',
    name: 'Shoe Cleaning Service Locations in Los Angeles and Orange County',
    description:
      'Find professional shoe and sneaker cleaning service locations in Los Angeles County and Orange County.',
    url: 'https://rumihauslab.com/locations',
    mainEntity: {
      '@type': 'ItemList',
      name: 'RumiHaus Lab service locations',
      itemListElement: filteredStations.map((station, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'LocalBusiness',
          name: station.name,
          telephone: station.phone,
          address: station.address,
          areaServed: station.location,
          image: station.imageUrl,
        },
      })),
    },
  };

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(locationsSchema) }}
      />
      <Navbar />

      <main className="flex-1">
        {/* Integrated Search Hero */}
        <section className="relative pt-32 pb-12 md:pt-48 md:pb-24 bg-white overflow-hidden">
          {/* Decorative Background Elements */}
          <div className="absolute inset-0 bg-float-dots opacity-30" />
          <div className="absolute top-[-10%] right-[-5%] w-125 h-125 bg-blue-50/50 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 left-[10%] w-100 h-100 bg-sky-50/40 rounded-full blur-[100px]" />

          <div className="container relative z-10 mx-auto px-4 md:px-8">
            <div className="max-w-4xl mx-auto flex flex-col items-center">
              <h1 className="sr-only">
                Shoe Cleaning Service Locations in Los Angeles and Orange County
              </h1>
              {/* The "Laboratory-grade" Search Bar */}
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="w-full relative group"
              >
                <div className="absolute -inset-1 bg-linear-to-r from-blue-100 to-sky-100 rounded-[2rem] md:rounded-[3rem] blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-1000" />
                <div className="relative flex flex-row gap-2 md:gap-4 p-2 md:p-3 rounded-full md:rounded-[3.5rem] bg-white border border-slate-100 soft-shadow items-center">
                  <div className="relative flex-1 flex items-center">
                    <Search
                      className="absolute left-4 md:left-7 text-slate-300 group-focus-within:text-pure-blue transition-colors"
                      size={20}
                    />
                    <input
                      type="text"
                      placeholder="Search neighborhood..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full h-14 md:h-16 bg-transparent pl-12 md:pl-16 pr-4 md:pr-8 text-base md:text-lg font-bold text-slate-900 outline-none placeholder:text-slate-400"
                    />
                  </div>

                  <div className="h-10 w-10 md:h-16 md:w-16 flex items-center justify-center pr-2 md:pr-8">
                    <Navigation2
                      size={24}
                      className="text-pure-blue opacity-50 animate-pulse w-5 h-5 md:w-6 md:h-6"
                    />
                  </div>
                </div>
              </motion.div>

              {/* District Shortcut Chips - Mobile Scrollable with Abbreviated Names */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-8 md:mt-12 flex w-full md:w-auto overflow-x-auto no-scrollbar md:flex-wrap justify-start md:justify-center gap-2 md:gap-3 px-2"
              >
                {locations.map((loc) => {
                  // Abbreviate for mobile
                  const label =
                    loc === 'All Districts'
                      ? 'All'
                      : loc === 'Los Angeles County'
                        ? 'LA'
                        : loc === 'Orange County'
                          ? 'OC'
                          : loc;

                  return (
                    <button
                      key={loc}
                      onClick={() => setSelectedLocation(loc)}
                      className={`shrink-0 cursor-pointer px-5 md:px-6 py-2 md:py-2.5 rounded-full text-[10px] md:text-[10px] font-black uppercase tracking-widest transition-all ${
                        selectedLocation === loc
                          ? 'bg-slate-900 text-white shadow-lg'
                          : 'bg-white border border-slate-100 text-slate-400 hover:border-blue-200 hover:text-pure-blue'
                      }`}
                    >
                      <span className="md:hidden">{label}</span>
                      <span className="hidden md:inline">{loc}</span>
                    </button>
                  );
                })}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Results with Count Indicator */}
        <section className="py-12 md:py-24 bg-white border-t border-slate-50">
          <div className="container mx-auto px-4 md:px-8">
            {loading ? (
              <div className="flex flex-col items-center py-20">
                <Loader2 className="animate-spin text-pure-blue mb-4" size={40} />
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  Loading...
                </p>
              </div>
            ) : filteredStations.length > 0 ? (
              <div className="grid gap-4 md:gap-8 xl:grid-cols-2">
                {filteredStations.map((station, index) => (
                  <motion.div
                    key={station.$id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="overflow-hidden rounded-[1.5rem] md:rounded-[3rem] border border-slate-100 bg-white p-3 md:p-8 transition-all hover:soft-shadow group"
                  >
                    <div className="flex flex-row md:flex-row gap-4 md:gap-10 items-center md:items-start text-left md:text-left">
                      <div className="w-24 h-24 md:w-64 md:h-auto shrink-0 overflow-hidden rounded-xl md:rounded-[2.5rem] relative aspect-square soft-shadow">
                        <img
                          src={
                            station.imageUrl ||
                            (index % 2 === 0
                              ? 'https://images.unsplash.com/photo-1621905252507-b354bcadc0d4?q=80&w=600&auto=format&fit=crop'
                              : 'https://images.unsplash.com/photo-1595341888016-a392ef81b7de?q=80&w=600&auto=format&fit=crop')
                          }
                          alt={station.name}
                          className="h-full w-full object-cover transition-all duration-1000 group-hover:scale-110"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <h3 className="mb-2 md:mb-6 font-display text-lg md:text-3xl font-black tracking-tight text-slate-900 leading-tight truncate">
                          {station.name}
                        </h3>
                        <div className="flex flex-col items-start space-y-2 md:space-y-4 text-[11px] md:text-[15px] font-bold text-slate-400">
                          <a
                            href={`tel:${station.phone}`}
                            className="flex items-center gap-2 md:gap-4 hover:text-pure-blue transition-colors group/link"
                          >
                            <div className="flex h-7 w-7 md:h-10 md:w-10 shrink-0 items-center justify-center rounded-lg md:rounded-xl bg-blue-50/50 text-pure-blue group-hover/link:bg-pure-blue group-hover/link:text-white transition-all">
                              <Phone size={12} className="md:w-4 md:h-4" />
                            </div>
                            <span className="truncate">{formatPhoneNumber(station.phone)}</span>
                          </a>
                          <a
                            href={getGoogleMapsUrl(station.address)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 md:gap-4 hover:text-pure-blue transition-colors group/link"
                          >
                            <div className="flex h-7 w-7 md:h-10 md:w-10 shrink-0 items-center justify-center rounded-lg md:rounded-xl bg-blue-50/50 text-pure-blue group-hover/link:bg-pure-blue group-hover/link:text-white transition-all">
                              <MapPin size={12} className="md:w-4 md:h-4" />
                            </div>
                            <span className="leading-tight line-clamp-2 md:line-clamp-none">
                              {station.address}
                            </span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 md:py-40 text-center px-4">
                <div className="mb-8 md:mb-10 rounded-full bg-slate-50 p-8 md:p-12 text-slate-200">
                  <Search className="w-16 h-16 md:w-20 md:h-20" strokeWidth={1} />
                </div>
                <h3 className="mb-4 font-display text-3xl md:text-5xl font-black tracking-tighter text-slate-900">
                  NO STATIONS <span className="text-pure-blue">FOUND.</span>
                </h3>
                <p className="text-base md:text-xl font-medium text-slate-300 max-w-sm mx-auto">
                  Try searching in another district or clearing your filters.
                </p>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default LocationsPage;
