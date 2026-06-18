import React, { useState } from 'react';
import { useEvents } from '../context/EventContext';
import { Vendor, VendorCategory } from '../types';
import { Search, Plus, Trash, ShieldAlert, Star, Mail, Phone, Lock, CheckCircle2 } from 'lucide-react';

export const VendorsScreen: React.FC = () => {
  const { vendors, addVendor, deleteVendor, updateVendor } = useEvents();

  // Search/Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<VendorCategory | 'All'>('All');

  // Input states
  const [name, setName] = useState('');
  const [category, setCategory] = useState<VendorCategory>('Caterer');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [pricing, setPricing] = useState('$150/hr');
  const [rating, setRating] = useState(5.0);
  const [availability, setAvailability] = useState<'Available' | 'Fully Booked'>('Available');

  const handleRegisterVendor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;
    addVendor({
      name,
      category,
      email: email || `contact@${name.toLowerCase().replace(/[^a-z0-9]/g, '')}.com`,
      phone: phone || '+1 (555) 015-3344',
      pricing,
      rating,
      availability
    });
    setName('');
    setEmail('');
    setPhone('');
    setPricing('$150/hr');
  };

  const filteredVendors = vendors.filter((v) => {
    const matchesSearch = v.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          v.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || v.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div id="vendors_panel_root" className="space-y-6 text-slate-100 animate-fade-in font-sans">
      
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl border border-white/5 bg-slate-900/40 backdrop-blur-md">
        <div>
          <h2 className="text-xl font-bold text-white tracking-tight">Suppliers & Vendor Directory</h2>
          <p className="text-xs text-slate-500 font-mono">Industry contractor list featuring 20+ robust mock contacts</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-500" />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Lookup pricing, partner names..."
              className="text-xs bg-slate-950 border border-white/10 rounded-lg py-2 pl-8 pr-4 text-white focus:outline-none focus:border-indigo-500"
            />
          </div>

          <select 
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value as any)}
            className="text-xs bg-slate-950 border border-white/10 rounded-lg p-2 text-slate-300"
          >
            <option value="All">All Categories</option>
            <option value="Caterer">Caterers</option>
            <option value="Photographer">Photographers</option>
            <option value="DJ">DJs</option>
            <option value="Venue">Venues</option>
            <option value="Security">Security</option>
            <option value="Decorator">Decorating</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

        {/* Column 1: Onboard Vendor Partner Form */}
        <div className="p-5 rounded-xl border border-white/5 bg-slate-900/10 backdrop-blur-md space-y-4 h-max">
          <div className="pb-3 border-b border-white/5">
            <h3 className="text-sm font-bold text-white">Partner Registration</h3>
            <p className="text-[10px] text-slate-500">Add catering groups or acoustic bands</p>
          </div>

          <form onSubmit={handleRegisterVendor} className="space-y-3.5 text-xs">
            <div className="space-y-1">
              <label className="block text-[10px] font-mono uppercase text-slate-400">Company Name</label>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Elite Wedding Florals Inc."
                className="w-full bg-slate-950 border border-white/10 rounded-lg p-2 text-white"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="block text-[10px] font-mono uppercase text-slate-400">Roster Category</label>
              <select 
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full bg-slate-950 border border-white/10 rounded-lg p-2 text-slate-200"
              >
                <option value="Caterer">Caterer</option>
                <option value="Photographer">Photographer</option>
                <option value="DJ">DJ</option>
                <option value="Venue">Venue</option>
                <option value="Security">Security</option>
                <option value="Decorator">Decorator</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="block text-[10px] font-mono uppercase text-slate-400">Pricing Base Tag</label>
              <input 
                type="text" 
                value={pricing}
                onChange={(e) => setPricing(e.target.value)}
                placeholder="$250/hr flat or $3,000 flat"
                className="w-full bg-slate-950 border border-white/10 rounded-lg p-2 text-white"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="block text-[10px] font-mono uppercase text-slate-400">Ratings (1.0 to 5.0)</label>
              <input 
                type="number" 
                step="0.1"
                min="1.0"
                max="5.0"
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
                className="w-full bg-slate-950 border border-white/10 rounded-lg p-2 text-white text-center font-mono"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="block text-[10px] font-mono uppercase text-slate-400">Rent Availability State</label>
              <select 
                value={availability}
                onChange={(e) => setAvailability(e.target.value as any)}
                className="w-full bg-slate-950 border border-white/10 rounded-lg p-2 text-slate-200"
              >
                <option value="Available">Available</option>
                <option value="Fully Booked">Fully Booked</option>
              </select>
            </div>

            <button 
              type="submit"
              className="w-full py-2.5 rounded-lg bg-indigo-500 hover:bg-indigo-600 text-slate-950 font-bold cursor-pointer"
            >
              Sign Partner
            </button>
          </form>
        </div>

        {/* Columns 2, 3, 4: Vendor Grid cards list */}
        <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 font-sans">
          {filteredVendors.length > 0 ? (
            filteredVendors.map((v) => (
              <div 
                key={v.id}
                className="p-5 rounded-xl border border-white/5 bg-slate-900/10 backdrop-blur-sm hover:border-white/10 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-white/5 mb-3">
                    <span className="text-[9px] font-mono bg-pink-500/15 text-pink-300 border border-pink-500/25 px-2 py-0.5 rounded">
                      {v.category}
                    </span>
                    <button 
                      onClick={() => deleteVendor(v.id)}
                      className="text-slate-500 hover:text-rose-400"
                    >
                      <Trash className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <h4 className="text-xs sm:text-sm font-bold text-white mb-2">{v.name}</h4>
                  
                  {/* Rating Stars */}
                  <div className="flex items-center gap-1 text-amber-400 text-xs mb-3 font-mono">
                    <Star className="h-3 w-3 fill-current" />
                    <span>{v.rating.toFixed(1)} star ratio</span>
                  </div>

                  {/* Contact lists */}
                  <div className="space-y-1.5 text-[10px] sm:text-xs text-slate-400 font-sans">
                    <div className="flex items-center gap-1.5 truncate">
                      <Mail className="h-3 w-3 text-slate-500" />
                      <span className="truncate">{v.email}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Phone className="h-3 w-3 text-slate-500" />
                      <span>{v.phone}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-xs font-mono">
                  <div>
                    <span className="block text-[8px] text-slate-500 uppercase">Pricing tag</span>
                    <span className="text-indigo-300 font-bold">{v.pricing}</span>
                  </div>

                  {/* Status checkbox switch */}
                  <button
                    onClick={() => updateVendor({
                      ...v,
                      availability: v.availability === 'Available' ? 'Fully Booked' : 'Available'
                    })}
                    className={`text-[8px] sm:text-[9px] font-mono px-2 py-0.5 rounded flex items-center gap-1 font-semibold ${
                      v.availability === 'Available' ? 'bg-emerald-500/10 text-emerald-300' : 'bg-slate-500/10 text-slate-400 hover:text-rose-400'
                    }`}
                  >
                    <CheckCircle2 className="h-2.5 w-2.5" />
                    {v.availability}
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-20 text-center border border-white/5 rounded-xl bg-slate-900/10">
              <ShieldAlert className="h-10 w-10 text-slate-600 mx-auto mb-4" />
              <p className="text-sm font-mono text-slate-500">No partner directories matching search tag found.</p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
