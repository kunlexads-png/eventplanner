import React, { useState } from 'react';
import { useEvents } from '../context/EventContext';
import { Ticket } from '../types';
import { QrCode, DollarSign, Award, Ticket as TicketIcon, Play, Briefcase, Info, Download } from 'lucide-react';

export const TicketingScreen: React.FC = () => {
  const { events, tickets, sellTicket, addTicketType } = useEvents();

  // Selected event focus state
  const [selectedEventId, setSelectedEventId] = useState<string>(events[0]?.id || '');

  // Addition states for new category pass
  const [category, setCategory] = useState<'General Admission' | 'VIP' | 'Early Bird'>('General Admission');
  const [price, setPrice] = useState(49);
  const [maxQuantity, setMaxQuantity] = useState(100);

  // Processing metrics
  const activeTickets = tickets.filter(t => t.eventId === selectedEventId);
  const targetEvent = events.find(e => e.id === selectedEventId);

  // Math sum total tracking
  const totalRevenue = activeTickets.reduce((sum, t) => sum + (t.price * t.quantitySold), 0);
  const totalCapacitySold = activeTickets.reduce((sum, t) => sum + t.quantitySold, 0);

  const handleCreateTicketType = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEventId) return;
    addTicketType({
      eventId: selectedEventId,
      category,
      price,
      maxQuantity,
      quantitySold: 0
    });
  };

  const handleSimulateSale = (tkCategory: string) => {
    const success = sellTicket(selectedEventId, tkCategory, 1);
    if (!success) {
      alert("This ticket category has reached maximum limit cap boundaries.");
    }
  };

  const handleDownloadStub = (tkCategory: string, amountPaid: number) => {
    alert(`Printable Digital Ticket generated successfully:\n\nEvent: "${targetEvent?.title}"\nTier: ${tkCategory}\nRegistry ID: PASS-EX-${Math.floor(Math.random() * 90000 + 10000)}\nPrice paid: $${amountPaid}\n\n[QR-Pass Ready for Scanner Check-ins]`);
  };

  return (
    <div id="ticketing_panel_root" className="space-y-6 text-slate-100 animate-fade-in font-sans">
      
      {/* Event Select Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl border border-white/5 bg-slate-900/40 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-indigo-500/10 text-indigo-400">
            <TicketIcon className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white tracking-tight">Ticketing Registry & Pass Sales</h2>
            <p className="text-xs text-slate-500 font-mono">Dynamic tier pricing, QR registration check-ins and revenue</p>
          </div>
        </div>

        <div>
          <select 
            value={selectedEventId}
            onChange={(e) => setSelectedEventId(e.target.value)}
            className="text-xs max-w-sm bg-slate-950 border border-white/10 rounded-lg p-2.5 text-slate-200"
            id="ticket_event_selector"
          >
            {events.slice(0, 15).map((e) => (
              <option key={e.id} value={e.id}>{e.title}</option>
            ))}
          </select>
        </div>
      </div>

      {targetEvent ? (
        <>
          {/* Revenue KPIs */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 rounded-xl border border-white/5 bg-slate-900/20 backdrop-blur-sm flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-mono tracking-widest text-slate-400 block mb-1">Gross Sales Revenue</span>
                <span className="text-2xl font-bold font-mono text-indigo-400">${totalRevenue.toLocaleString()}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400">
                <DollarSign className="h-5 w-5" />
              </div>
            </div>

            <div className="p-5 rounded-xl border border-white/5 bg-slate-900/20 backdrop-blur-sm flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-mono tracking-widest text-slate-400 block mb-1">Total Passes Sold</span>
                <span className="text-2xl font-bold font-mono text-white">{totalCapacitySold} passes</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-500/10 text-slate-400">
                <TicketIcon className="h-5 w-5" />
              </div>
            </div>

            <div className="p-5 rounded-xl border border-white/5 bg-slate-900/20 backdrop-blur-sm flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-mono tracking-widest text-slate-400 block mb-1">Target Seat Cap</span>
                <span className="text-2xl font-bold font-mono text-white">{targetEvent.guestLimit} capacity</span>
              </div>
              <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400">
                <Award className="h-5 w-5" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 font-sans">
            
            {/* Left box: Create ticket categories */}
            <div className="p-5 rounded-xl border border-white/5 bg-slate-900/10 backdrop-blur-md space-y-4 h-max">
              <div className="pb-3 border-b border-white/5">
                <h3 className="text-sm font-bold text-white font-sans">Add Ticket Tier</h3>
                <span className="text-[10px] text-slate-500 font-mono">Create Early bird or VIP packages</span>
              </div>

              <form onSubmit={handleCreateTicketType} className="space-y-3.5 text-xs">
                <div className="space-y-1">
                  <label className="block text-[10px] font-mono uppercase text-slate-400">Tier Category</label>
                  <select 
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full bg-slate-950 border border-white/10 rounded-lg p-2.5 text-slate-300"
                  >
                    <option value="General Admission">General Admission</option>
                    <option value="VIP">VIP Admission</option>
                    <option value="Early Bird">Early Bird Special</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-[10px] font-mono uppercase text-slate-400">Price Per Pass ($)</label>
                  <input 
                    type="number" 
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-white/10 rounded-lg p-2.5 text-white font-mono text-center"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-[10px] font-mono uppercase text-slate-400">Maximum Tickets For Sale</label>
                  <input 
                    type="number" 
                    value={maxQuantity}
                    onChange={(e) => setMaxQuantity(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-white/10 rounded-lg p-2.5 text-white font-mono text-center"
                    required
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full py-2.5 rounded-lg bg-indigo-500 hover:bg-indigo-600 text-slate-950 font-bold cursor-pointer"
                >
                  Create Package
                </button>
              </form>
            </div>

            {/* Right boxes (2 cols): Lists with QR Codes */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-400">Tiers Checklist & QR verification stubs</h3>
              
              {activeTickets.length > 0 ? (
                activeTickets.map((t) => {
                  const percentSold = t.maxQuantity > 0 ? (t.quantitySold / t.maxQuantity) * 100 : 0;
                  return (
                    <div 
                      key={t.id}
                      className="p-5 rounded-xl border border-white/5 bg-slate-900/10 backdrop-blur-sm hover:border-white/10 transition-all flex flex-col sm:flex-row items-center justify-between gap-6"
                    >
                      <div className="flex items-center gap-4 flex-1">
                        {/* Mock QR Asset rendered in HTML circles and boxes */}
                        <div className="p-2bg-white/5 border border-white/10 rounded-lg flex items-center justify-center p-2.5">
                          <QrCode className="h-10 w-10 text-white" />
                        </div>

                        <div className="space-y-1 w-full">
                          <div className="flex items-center justify-between text-xs sm:text-sm">
                            <span className="font-bold text-slate-100">{t.category}</span>
                            <span className="text-indigo-300 font-bold font-mono">${t.price}</span>
                          </div>
                          
                          {/* Progress sold bars */}
                          <div className="h-1.5 w-full bg-slate-950 border border-white/5 rounded-full overflow-hidden">
                            <div className="h-full bg-indigo-400 rounded-full" style={{ width: `${Math.min(percentSold, 100)}%` }} />
                          </div>

                          <div className="flex justify-between items-center text-[10px] text-slate-500 font-mono">
                            <span>Sold: {t.quantitySold} / {t.maxQuantity} allocation</span>
                            <span className="text-slate-400">Total: ${(t.price * t.quantitySold).toLocaleString()}</span>
                          </div>
                        </div>
                      </div>

                      {/* Sell actions and Download buttons */}
                      <div className="flex sm:flex-col gap-2 w-full sm:w-auto">
                        <button
                          onClick={() => handleSimulateSale(t.category)}
                          className="flex-1 sm:w-28 text-[9px] font-mono py-1.5 px-3 rounded-lg border border-indigo-500/30 bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500 hover:text-white transition-colors cursor-pointer text-center"
                        >
                          Simulate Purchase
                        </button>
                        <button
                          onClick={() => handleDownloadStub(t.category, t.price)}
                          className="flex-1 sm:w-28 text-[9px] font-mono py-1.5 px-3 rounded-lg border border-white/10 hover:bg-white/5 text-slate-300 flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <Download className="h-3 w-3" />
                          Download PDF
                        </button>
                      </div>

                    </div>
                  );
                })
              ) : (
                <div className="py-20 text-center border border-white/5 rounded-xl bg-slate-900/10">
                  <Info className="h-10 w-10 text-slate-600 mx-auto mb-4" />
                  <p className="text-sm font-mono text-slate-500">No ticketing pricing tiers mapped. Use form to create.</p>
                </div>
              )}
            </div>

          </div>
        </>
      ) : (
        <div className="py-24 text-center border border-white/5 rounded-2xl bg-slate-900/10">
          <Info className="h-10 w-10 text-slate-600 mx-auto mb-4" />
          <p className="text-sm font-mono text-slate-500">Configure event catalog indexes first.</p>
        </div>
      )}

    </div>
  );
};
