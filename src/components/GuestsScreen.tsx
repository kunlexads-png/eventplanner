import React, { useState } from 'react';
import { useEvents } from '../context/EventContext';
import { Guest, RSVPStatus } from '../types';
import { Users, Search, Plus, Trash, Check, UserMinus, Sparkles, FolderDown } from 'lucide-react';

export const GuestsScreen: React.FC = () => {
  const { events, guests, addGuest, updateGuest, deleteGuest, importGuests } = useEvents();

  // Search and filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEventId, setSelectedEventId] = useState<string>('All');
  const [selectedRsvpFilter, setSelectedRsvpFilter] = useState<RSVPStatus | 'All'>('All');

  // Input states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [targetEventInput, setTargetEventInput] = useState(events[0]?.id || '');
  const [rsvp, setRsvp] = useState<RSVPStatus>('Attending');

  // Stats
  const attendingCount = guests.filter(g => g.rsvp === 'Attending').length;
  const pendingCount = guests.filter(g => g.rsvp === 'Pending').length;
  const declinedCount = guests.filter(g => g.rsvp === 'Declined').length;

  const handleRegisterGuest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !targetEventInput) return;
    addGuest({
      eventId: targetEventInput,
      name,
      email: email || `${name.toLowerCase().replace(/[^a-z]/g, '')}@example.com`,
      phone: phone || '+1 (555) 014-9988',
      rsvp,
      notes: 'Manually logged guest'
    });
    setName('');
    setEmail('');
    setPhone('');
  };

  // Simulated spreadsheet CSV batch import
  const handleBatchImport = () => {
    if (!targetEventInput) return;
    const batchList = [
      { name: 'Dr. Oliver Twist', email: 'oliver@twistcorp.com', phone: '+1 (555) 018-4433', rsvp: 'Attending' as RSVPStatus },
      { name: 'Sofia Vergara', email: 'sofia@vergara.com', phone: '+1 (555) 018-4455', rsvp: 'Pending' as RSVPStatus },
      { name: 'Alexander Hamilton', email: 'hamilton@treasury.gov', phone: '+1 (555) 018-4466', rsvp: 'Attending' as RSVPStatus },
      { name: 'Aria Stark', email: 'aria@winterfell.org', phone: '+1 (555) 018-4477', rsvp: 'Declined' as RSVPStatus },
    ];
    importGuests(targetEventInput, batchList);
  };

  const filteredGuests = guests.filter((g) => {
    const matchesSearch = g.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          g.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesEvent = selectedEventId === 'All' || g.eventId === selectedEventId;
    const matchesRsvp = selectedRsvpFilter === 'All' || g.rsvp === selectedRsvpFilter;
    return matchesSearch && matchesEvent && matchesRsvp;
  });

  return (
    <div id="guests_panel_root" className="space-y-6 text-slate-100 animate-fade-in font-sans">
      
      {/* RSVP Stats Indicators */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl border border-white/5 bg-slate-900/40 backdrop-blur-sm">
          <span className="text-[10px] uppercase font-mono tracking-widest text-slate-400">Total Registered</span>
          <p className="text-2xl font-bold font-mono mt-1">{guests.length}</p>
        </div>
        <div className="p-4 rounded-xl border border-white/5 bg-slate-900/40 backdrop-blur-sm">
          <span className="text-[10px] uppercase font-mono tracking-widest text-emerald-400">Attending Checkins</span>
          <p className="text-2xl font-bold font-mono text-emerald-400 mt-1">{attendingCount}</p>
        </div>
        <div className="p-4 rounded-xl border border-white/5 bg-slate-900/40 backdrop-blur-sm">
          <span className="text-[10px] uppercase font-mono tracking-widest text-amber-400">Awaiting Feedback</span>
          <p className="text-2xl font-bold font-mono text-amber-400 mt-1">{pendingCount}</p>
        </div>
        <div className="p-4 rounded-xl border border-white/5 bg-slate-900/40 backdrop-blur-sm">
          <span className="text-[10px] uppercase font-mono tracking-widest text-slate-500">Declined / Out</span>
          <p className="text-2xl font-bold font-mono text-slate-500 mt-1">{declinedCount}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Column 1: Inline Register Form & CSV Mock Importer */}
        <div className="p-5 rounded-xl border border-white/5 bg-slate-900/10 backdrop-blur-md space-y-6 h-max">
          <div className="pb-3 border-b border-white/5 flex items-center justify-between">
            <h3 className="text-sm font-bold text-white">Guest Registration</h3>
            <span className="text-[9px] font-mono p-1 bg-indigo-500/10 text-indigo-300 rounded font-semibold">Active Portal</span>
          </div>

          <form onSubmit={handleRegisterGuest} className="space-y-4 text-xs">
            <div className="space-y-1">
              <label className="block text-[10px] font-mono uppercase text-slate-400">Assign to Event</label>
              <select 
                value={targetEventInput}
                onChange={(e) => setTargetEventInput(e.target.value)}
                className="w-full bg-slate-950 border border-white/10 rounded-lg p-2.5 text-slate-200"
                required
              >
                {events.map((e) => (
                  <option key={e.id} value={e.id}>{e.title}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="block text-[10px] font-mono uppercase text-slate-400">Full Name</label>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Dr. Noel Smith..."
                className="w-full bg-slate-950 border border-white/10 rounded-lg p-2.5 text-white"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="block text-[10px] font-mono uppercase text-slate-400">Email Address</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="address@domain.com"
                className="w-full bg-slate-950 border border-white/10 rounded-lg p-2.5 text-white"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-[10px] font-mono uppercase text-slate-400">Response Status (RSVP)</label>
              <select 
                value={rsvp}
                onChange={(e) => setRsvp(e.target.value as RSVPStatus)}
                className="w-full bg-slate-950 border border-white/10 rounded-lg p-2.5 text-slate-200"
              >
                <option value="Attending">Attending</option>
                <option value="Pending">Pending</option>
                <option value="Declined">Declined</option>
              </select>
            </div>

            <button 
              type="submit"
              className="w-full py-2.5 rounded-lg bg-indigo-500 hover:bg-indigo-600 text-slate-950 font-bold cursor-pointer"
            >
              Add Attendee
            </button>
          </form>

          {/* Helper batch simulated sheet import button */}
          <div className="pt-4 border-t border-white/5 space-y-3">
            <div className="flex items-center gap-1.5 text-xs text-slate-300 font-sans">
              <Sparkles className="h-4 w-4 text-indigo-400" />
              <span>Simulated Excel Bulk Importer</span>
            </div>
            <p className="text-[10px] text-slate-500">Auto-inject 4 verified mock responses into the active target event selection.</p>
            <button 
              onClick={handleBatchImport}
              className="w-full text-xs font-mono py-2 rounded-lg border border-white/10 hover:bg-white/5 text-slate-300 flex items-center justify-center gap-2 cursor-pointer"
            >
              <FolderDown className="h-3.5 w-3.5" />
              Batch Import Mock CSV Ledgers
            </button>
          </div>
        </div>

        {/* Column 2 & 3: Large searchable tables */}
        <div className="lg:col-span-2 p-5 rounded-xl border border-white/5 bg-slate-900/10 backdrop-blur-md space-y-4">
          
          {/* Internal filters */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-500" />
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Lookup name or email address..."
                className="w-full text-xs bg-slate-950 border border-white/5 rounded-lg py-2 pl-8 text-white focus:outline-none"
              />
            </div>

            <select 
              value={selectedEventId}
              onChange={(e) => setSelectedEventId(e.target.value)}
              className="text-xs bg-slate-950 border border-white/5 rounded-lg py-2 px-3 text-slate-300"
            >
              <option value="All">All Events</option>
              {events.slice(0, 15).map(e => (
                <option key={e.id} value={e.id}>{e.title}</option>
              ))}
            </select>

            <select 
              value={selectedRsvpFilter}
              onChange={(e) => setSelectedRsvpFilter(e.target.value as any)}
              className="text-xs bg-slate-950 border border-white/5 rounded-lg py-2 px-3 text-slate-300"
            >
              <option value="All">All RSVP state</option>
              <option value="Attending">Attending</option>
              <option value="Pending">Pending</option>
              <option value="Declined">Declined</option>
            </select>
          </div>

          {/* Render layout table */}
          <div className="overflow-x-auto rounded-xl border border-white/5 bg-slate-950/20 max-h-[450px] overflow-y-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-white/5 bg-slate-950/40 text-slate-400 uppercase font-mono text-[9px] tracking-wider">
                  <th className="p-3">Guest</th>
                  <th className="p-3">Connected Event</th>
                  <th className="p-3">Rsvp Response</th>
                  <th className="p-3 text-right">Delete</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredGuests.length > 0 ? (
                  filteredGuests.map((g) => {
                    const ev = events.find(e => e.id === g.eventId);
                    return (
                      <tr key={g.id} className="hover:bg-white/[0.01] transition-all">
                        <td className="p-3 font-sans">
                          <span className="font-semibold block text-slate-200">{g.name}</span>
                          <span className="text-[10px] text-slate-500 font-mono">{g.email}</span>
                        </td>
                        <td className="p-3 font-sans truncate text-slate-400 max-w-[150px]" title={ev?.title}>
                          {ev?.title || 'Unknown Event'}
                        </td>
                        <td className="p-3">
                          <select 
                            value={g.rsvp}
                            onChange={(e) => updateGuest({ ...g, rsvp: e.target.value as any })}
                            className={`text-[10px] font-mono border-0 rounded cursor-pointer p-1 font-semibold ${
                              g.rsvp === 'Attending' ? 'bg-emerald-500/10 text-emerald-300' :
                              g.rsvp === 'Pending' ? 'bg-amber-500/10 text-amber-300' :
                              'bg-rose-500/10 text-rose-300'
                            }`}
                          >
                            <option value="Attending" className="bg-slate-950 text-slate-300">Attending</option>
                            <option value="Pending" className="bg-slate-950 text-slate-300">Pending</option>
                            <option value="Declined" className="bg-slate-950 text-slate-300">Declined</option>
                          </select>
                        </td>
                        <td className="p-3 text-right">
                          <button 
                            onClick={() => deleteGuest(g.id)}
                            className="p-1 text-slate-500 hover:text-rose-400 transition-colors"
                          >
                            ×
                          </button>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={4} className="p-8 text-center text-slate-500 italic font-mono text-xs">No registered attendees matching found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

        </div>

      </div>

    </div>
  );
};
