'use client';

export const dynamic = 'force-dynamic';

import { useState, useEffect } from 'react';
import { databases, storage, client } from '../../../lib/appwrite';
import { ID, Query, Permission, Role } from 'appwrite';
import { motion, AnimatePresence } from 'motion/react';
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  X,
  Upload,
  Check,
  Loader2,
  MapPin,
  Phone,
} from 'lucide-react';

const DatabaseID = process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID || '';
const CollectionID = process.env.NEXT_PUBLIC_APPWRITE_COLLECTION_ID || '';
const BucketID = process.env.NEXT_PUBLIC_APPWRITE_STORAGE_BUCKET_ID || '';

interface Station {
  $id: string;
  name: string;
  phone: string;
  address: string;
  location: string;
  rating: number;
  lat: number;
  lng: number;
  imageUrl?: string;
}

const GOOGLE_MAPS_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

const AdminLocations = () => {
  const [stations, setStations] = useState<Station[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStation, setEditingStation] = useState<Station | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    location: 'Los Angeles County',
    imageUrl: '',
    lat: 0,
    lng: 0,
  });
  const [uploading, setUploading] = useState(false);

  const formatPhoneNumber = (phone: string) => {
    if (!phone) return '';
    const cleaned = phone.replace(/\D/g, '');
    const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
    if (match) {
      return `(${match[1]}) ${match[2]}-${match[3]}`;
    }
    return phone;
  };

  useEffect(() => {
    fetchStations();
  }, []);

  const fetchStations = async () => {
    try {
      const response = await databases.listDocuments(DatabaseID, CollectionID);
      setStations(response.documents as any);
    } catch (error) {
      console.error('Fetch error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const result = await storage.createFile(BucketID, ID.unique(), file);
      // Construct file preview URL
      const fileUrl = `${process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT}/storage/buckets/${BucketID}/files/${result.$id}/view?project=${process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID}`;
      setFormData({ ...formData, imageUrl: fileUrl });
    } catch (error) {
      console.error('Upload failed:', error);
    } finally {
      setUploading(false);
    }
  };

  const getCoordinates = async (address: string) => {
    if (!GOOGLE_MAPS_API_KEY) return { lat: 34.0522, lng: -118.2437 }; // Default to LA if no key
    try {
      const response = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(address)}&key=${GOOGLE_MAPS_API_KEY}`,
      );
      const data = await response.json();
      if (data.results && data.results[0]) {
        return data.results[0].geometry.location;
      }
    } catch (error) {
      console.error('Geocoding error:', error);
    }
    return { lat: 34.0522, lng: -118.2437 };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Sanitize phone number to digits only (should be 10 digits)
    const sanitizedPhone = formData.phone.replace(/\D/g, '');

    if (sanitizedPhone.length !== 10) {
      alert('Invalid Phone Number. Please enter exactly 10 digits (e.g., 7147321810).');
      return;
    }

    setLoading(true);
    try {
      // Auto-fetch coordinates before saving
      const coords = await getCoordinates(formData.address);
      const finalData = { ...formData, phone: sanitizedPhone, ...coords };

      if (editingStation) {
        await databases.updateDocument(DatabaseID, CollectionID, editingStation.$id, finalData);
      } else {
        await databases.createDocument(DatabaseID, CollectionID, ID.unique(), {
          ...finalData,
          rating: 5.0,
        });
      }
      setIsModalOpen(false);
      setEditingStation(null);
      resetForm();
      fetchStations();
    } catch (error: any) {
      console.error('Submit failed:', error);
      alert(`Submit failed: ${error.message}.`);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this station?')) return;
    try {
      await databases.deleteDocument(DatabaseID, CollectionID, id);
      fetchStations();
    } catch (error) {
      console.error('Delete failed:', error);
    }
  };

  const openEdit = (station: Station) => {
    setEditingStation(station);
    setFormData({
      name: station.name,
      phone: station.phone,
      address: station.address,
      location: station.location,
      imageUrl: station.imageUrl || '',
      lat: station.lat || 0,
      lng: station.lng || 0,
    });
    setIsModalOpen(true);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      phone: '',
      address: '',
      location: 'Los Angeles County',
      imageUrl: '',
      lat: 0,
      lng: 0,
    });
  };

  const filteredStations = stations.filter(
    (s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.location.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="font-display text-3xl md:text-5xl font-black tracking-tight text-slate-900 mb-2 uppercase">
            STATION <span className="text-pure-blue">MANAGEMENT.</span>
          </h1>
          <p className="text-slate-400 font-bold text-sm uppercase tracking-widest">
            Listing and editing service locations
          </p>
        </div>
        <button
          onClick={() => {
            resetForm();
            setEditingStation(null);
            setIsModalOpen(true);
          }}
          className="cursor-pointer flex items-center justify-center gap-3 rounded-2xl bg-slate-900 px-8 py-4 text-xs font-black uppercase tracking-widest text-white hover:bg-pure-blue transition-all active:scale-95 w-full md:w-auto"
        >
          <Plus size={18} />
          Add New Station
        </button>
      </div>

      <div className="bg-white rounded-[3rem] border border-slate-100 overflow-hidden soft-shadow">
        <div className="p-8 border-b border-slate-100 bg-slate-50/50">
          <div className="relative">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
            <input
              type="text"
              placeholder="Search stations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-slate-100 rounded-2xl py-4 pl-14 pr-8 text-sm font-bold text-slate-900 outline-none focus:border-pure-blue"
            />
          </div>
        </div>

        {/* Mobile View: Card List */}
        <div className="md:hidden divide-y divide-slate-100">
          {loading && !stations.length ? (
            <div className="p-12 text-center">
              <Loader2 className="animate-spin text-pure-blue mx-auto mb-4" size={32} />
              <div className="text-[10px] font-black text-slate-300 uppercase tracking-widest">
                Syncing Stations...
              </div>
            </div>
          ) : (
            filteredStations.map((station) => (
              <div key={station.$id} className="p-6 space-y-4">
                <div className="flex items-start gap-4">
                  <div className="h-16 w-16 rounded-2xl bg-slate-100 overflow-hidden shrink-0 border border-slate-100">
                    {station.imageUrl ? (
                      <img
                        src={station.imageUrl}
                        alt={station.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="h-full w-full flex items-center justify-center text-slate-300">
                        <MapPin size={24} />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-black text-slate-900 uppercase tracking-tight truncate">
                      {station.name}
                    </div>
                    <div className="text-[10px] font-bold text-slate-400 flex items-center gap-1 uppercase mt-1">
                      <MapPin size={10} className="text-pure-blue" />
                      {station.location}
                    </div>
                  </div>
                </div>

                <div className="bg-slate-50/50 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center gap-3 text-[11px] font-bold text-slate-500">
                    <Phone size={14} className="text-slate-300" />
                    {formatPhoneNumber(station.phone)}
                  </div>
                  <div className="flex items-start gap-3 text-[10px] font-medium text-slate-400">
                    <MapPin size={14} className="text-slate-300 shrink-0" />
                    <span className="leading-relaxed">{station.address}</span>
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    onClick={() => openEdit(station)}
                    className="flex-1 flex items-center justify-center gap-2 py-3 bg-white border border-slate-100 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-500"
                  >
                    <Edit2 size={14} />
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(station.$id)}
                    className="flex-1 flex items-center justify-center gap-2 py-3 bg-white border border-slate-100 rounded-xl text-[10px] font-black uppercase tracking-widest text-red-400"
                  >
                    <Trash2 size={14} />
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Desktop View: Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                <th className="px-8 py-6">Station / Location</th>
                <th className="px-8 py-6">Contact</th>
                <th className="px-8 py-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {loading && !stations.length ? (
                <tr>
                  <td colSpan={4} className="px-8 py-20 text-center">
                    <Loader2 className="animate-spin text-pure-blue mx-auto mb-4" size={32} />
                    <div className="text-xs font-black text-slate-300 uppercase tracking-widest">
                      Synchronizing Database...
                    </div>
                  </td>
                </tr>
              ) : (
                filteredStations.map((station) => (
                  <tr key={station.$id} className="group hover:bg-slate-50/50 transition-colors">
                    <td className="px-8 py-8">
                      <div className="flex items-center gap-5">
                        <div className="h-16 w-16 rounded-2xl bg-slate-100 overflow-hidden shrink-0 border border-slate-100">
                          {station.imageUrl ? (
                            <img
                              src={station.imageUrl}
                              alt={station.name}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="h-full w-full flex items-center justify-center text-slate-300">
                              <MapPin size={24} />
                            </div>
                          )}
                        </div>
                        <div>
                          <div className="text-base font-black text-slate-900 mb-1 uppercase tracking-tight">
                            {station.name}
                          </div>
                          <div className="text-[11px] font-bold text-slate-400 flex items-center gap-1">
                            <MapPin size={12} />
                            {station.location}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-8">
                      <div className="flex flex-col gap-1 text-xs font-bold text-slate-500">
                        <div className="flex items-center gap-2">
                          <Phone size={14} className="text-slate-300" />
                          {formatPhoneNumber(station.phone)}
                        </div>
                        <div className="truncate max-w-50 text-[11px] text-slate-400">
                          {station.address}
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-8 text-right">
                      <div className="flex items-center justify-end gap-3">
                        <button
                          onClick={() => openEdit(station)}
                          className="p-3 bg-white border border-slate-100 rounded-xl text-slate-400 hover:text-pure-blue hover:border-pure-blue transition-all"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(station.$id)}
                          className="p-3 bg-white border border-slate-100 rounded-xl text-slate-400 hover:text-red-500 hover:border-red-100 transition-all"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Form */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-3xl bg-white rounded-[2rem] md:rounded-[3rem] shadow-2xl overflow-hidden"
            >
              <div className="p-6 md:p-10 border-b border-slate-50 flex items-center justify-between">
                <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight">
                  {editingStation ? 'Edit Station' : 'New Laboratory Node'}
                </h2>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 text-slate-300 hover:text-slate-900"
                >
                  <X size={24} />
                </button>
              </div>

              <form
                onSubmit={handleSubmit}
                className="p-6 md:p-10 space-y-6 md:space-y-8 max-h-[75vh] md:max-h-[70vh] overflow-y-auto"
              >
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">
                      Station Name
                    </label>
                    <input
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-slate-50 border-2 border-transparent rounded-3xl py-4 px-6 text-sm font-bold text-slate-900 outline-none focus:border-pure-blue"
                      placeholder="e.g. RumiHaus Lab DTLA"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">
                      Location Group
                    </label>
                    <select
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="w-full bg-slate-50 border-2 border-transparent rounded-3xl py-4 px-6 text-sm font-bold text-slate-900 outline-none focus:border-pure-blue"
                    >
                      <option>Los Angeles County</option>
                      <option>Orange County</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">
                    Physical Address
                  </label>
                  <input
                    required
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full bg-slate-50 border-2 border-transparent rounded-3xl py-4 px-6 text-sm font-bold text-slate-900 outline-none focus:border-pure-blue"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">
                      Contact Phone
                    </label>
                    <input
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-slate-50 border-2 border-transparent rounded-3xl py-4 px-6 text-base font-bold text-slate-900 outline-none focus:border-pure-blue"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">
                      Image Upload
                    </label>
                    <div className="relative">
                      <input
                        type="file"
                        onChange={handleFileUpload}
                        className="hidden"
                        id="file-upload"
                      />
                      <label
                        htmlFor="file-upload"
                        className="cursor-pointer w-full flex items-center justify-between bg-slate-50 rounded-3xl py-4 px-6 text-xs font-black text-slate-400 border-2 border-dashed border-slate-200 hover:border-pure-blue hover:text-pure-blue transition-all"
                      >
                        {uploading
                          ? 'Processing File...'
                          : formData.imageUrl
                            ? 'Image Ready'
                            : 'Choose File'}
                        {formData.imageUrl ? <Check size={16} /> : <Upload size={16} />}
                      </label>
                    </div>
                  </div>
                </div>

                <div className="pt-8 grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="cursor-pointer py-5 px-8 rounded-2xl bg-slate-50 text-xs font-black uppercase tracking-widest text-slate-400 hover:bg-slate-100 transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="cursor-pointer py-5 px-8 rounded-2xl bg-slate-900 text-xs font-black uppercase tracking-widest text-white hover:bg-pure-blue shadow-xl shadow-slate-900/10 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                  >
                    {loading && <Loader2 className="animate-spin" size={16} />}
                    {editingStation ? 'Update Station' : 'Activate Station'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminLocations;
