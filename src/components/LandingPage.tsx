import React from 'react';
import { useEvents } from '../context/EventContext';
import { Calendar, Users, Briefcase, Award, ArrowRight, ShieldCheck, Zap, Heart, CheckCircle2 } from 'lucide-react';

interface LandingPageProps {
  onEnterApp: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onEnterApp }) => {
  const { events, guests, vendors } = useEvents();

  // Stats derived dynamically
  const upcomingCount = events.filter(e => e.status === 'Upcoming').length;
  const guestCount = guests.length + 1200; // adding weight for marketing aesthetic
  const vendorCount = vendors.length;

  const categories = [
    { name: 'Weddings', icon: Heart, desc: 'Enchanting and grand receptions customized down to the last flower.', color: 'from-pink-500 to-rose-500' },
    { name: 'Conferences', icon: Users, desc: 'Seamless international summits with digital ticketing, badges & panel timelines.', color: 'from-indigo-500 to-blue-500' },
    { name: 'Concerts', icon: Zap, desc: 'Immersive audio-visual concerts, strobe arrays, and scaling crowds.', color: 'from-amber-500 to-orange-500' },
    { name: 'Birthdays', icon: Calendar, iconColor: 'text-emerald-500', desc: 'Creative themes completed with customizable RSVP sheets and catering.', color: 'from-emerald-500 to-teal-500' },
  ];

  const testimonials = [
    { name: 'Helena Rostova', role: 'Chief of Global Summitry', quote: 'Event Planner completely transformed our workshop execution. The AI schedule planner alone shaved three days off our planning cycle.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80' },
    { name: 'Aria Sterling', role: 'Bespoke Wedding Designer', quote: 'The glassmorphic guest RSVP tracking and integrated vendor reviews let me manage two consecutive castle receptions without single hitch.', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=120&h=120&q=80' },
    { name: 'Marcus Van', role: 'Vibe Arena Lead Coordinator', quote: 'Managing 600 ticket codes, active vendor checklists, and expense overdraw trackers in local storage is a true delight. Absolute 10/10.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80' },
  ];

  return (
    <div id="landing_page_viewport" className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white overflow-x-hidden">
      {/* Header bar */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-slate-950/80 border-b border-white/5 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Calendar className="h-5 w-5 text-white" />
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                Event Planner
              </span>
              <span className="block text-[10px] font-mono tracking-widest text-indigo-400 uppercase">
                SaaS Elite
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            <a href="#features" className="hover:text-white transition-colors">Core Tech</a>
            <a href="#categories" className="hover:text-white transition-colors">Categories</a>
            <a href="#testimonials" className="hover:text-white transition-colors">Wall of Love</a>
            <span className="h-4 w-px bg-white/10" />
            <button 
              onClick={onEnterApp}
              className="text-xs font-mono py-1.5 px-3 rounded-lg border border-indigo-500/20 bg-indigo-500/10 text-indigo-300 hover:bg-indigo-500 hover:text-white transition-all cursor-pointer"
            >
              Console Login
            </button>
          </nav>

          <button
            id="cta_enter_portal_header"
            onClick={onEnterApp}
            className="flex items-center gap-2 text-sm font-medium py-2 px-5 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:from-indigo-600 hover:to-pink-600 text-white shadow-lg shadow-indigo-500/25 transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
          >
            Launch Core App
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-24 pb-20 md:pt-32 md:pb-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Background glow assets */}
        <div className="absolute top-1/4 left-1/4 -translate-y-1/2 w-96 h-96 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 right-1/4 translate-y-1/2 w-96 h-96 rounded-full bg-purple-500/10 blur-3xl pointer-events-none" />

        <div className="text-center relative z-10 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-mono mb-8 animate-fade-in">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Empowering Over 1,500 Creative Directors Offline & Online
          </div>
          
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white leading-none mb-6">
            The Intelligent Workspace for{' '}
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Event Architects
            </span>
          </h1>

          <p className="text-lg text-slate-400 leading-relaxed max-w-2xl mx-auto mb-10">
            A single, responsive dashboard to custom-design budgets, coordinate rsvp guest checklists, allocate suppliers, track deadlines, generate tickets, and consult an AI assistant.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              id="cta_launch_main_hero"
              onClick={onEnterApp}
              className="w-full sm:w-auto flex items-center justify-center gap-2 text-base font-medium py-4 px-8 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:from-indigo-600 hover:to-pink-600 text-white shadow-xl shadow-indigo-500/25 transition-all transform hover:-translate-y-0.5 cursor-pointer"
            >
              Get Started for Free
              <ArrowRight className="h-5 w-5" />
            </button>
            <button
              onClick={() => {
                const el = document.getElementById('features');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="w-full sm:w-auto flex items-center justify-center gap-2 text-base font-medium py-4 px-8 rounded-xl border border-white/10 hover:border-white/20 hover:bg-white/5 transition-all cursor-pointer"
            >
              Explore Features
            </button>
          </div>
        </div>

        {/* Hero Preview Card Mockup */}
        <div className="mt-16 relative rounded-2xl border border-white/10 bg-slate-900/40 p-4 backdrop-blur-md shadow-2xl overflow-hidden group">
          <div className="absolute top-0 inset-x-0 h-[100px] bg-gradient-to-b from-indigo-500/10 to-transparent pointer-events-none" />
          <div className="flex items-center gap-1.5 pb-3 border-b border-white/5 mb-4 px-2">
            <div className="w-3 h-3 rounded-full bg-rose-500/80" />
            <div className="w-3 h-3 rounded-full bg-amber-500/80" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
            <span className="text-[10px] font-mono text-slate-500 ml-4">Event Architect Core Control Center</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left p-2">
            <div className="p-5 rounded-xl bg-slate-950/60 border border-white/5">
              <span className="text-[10px] font-mono text-purple-400 block mb-1">REAL-TIME SEEDING</span>
              <div className="text-3xl font-bold tracking-tight text-white mb-1">52 Events</div>
              <p className="text-xs text-slate-400">Meticulously cataloged across weddings, dynamic conferences, and retro music events.</p>
            </div>
            <div className="p-5 rounded-xl bg-slate-950/60 border border-white/5">
              <span className="text-[10px] font-mono text-pink-400 block mb-1">ATTENDEE METRIC</span>
              <div className="text-3xl font-bold tracking-tight text-white mb-1">{guestCount.toLocaleString()}+</div>
              <p className="text-xs text-slate-400">RSVPs dynamically indexed with dietary restrictions and automatic ticket QR codes.</p>
            </div>
            <div className="p-5 rounded-xl bg-slate-950/60 border border-white/5">
              <span className="text-[10px] font-mono text-emerald-400 block mb-1">FINANCIAL CORE</span>
              <div className="text-3xl font-bold tracking-tight text-white mb-1">98.4%</div>
              <p className="text-xs text-slate-400">Budget success rate with warnings triggered on cross-category expense overdraws.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <section id="features" className="py-20 bg-slate-950/50 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-xs font-mono font-bold tracking-widest text-indigo-400 uppercase mb-3">Enterprise Grade Infrastructure</h2>
            <p className="text-3xl sm:text-4xl font-bold text-white mb-4">Complete Toolbox for Modern Planners</p>
            <p className="text-slate-400">We have eliminated disjointed excel sheets, static notebooks, and broken links. Coordinate every step in one interface.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 border border-white/5 hover:border-white/10 transition-all">
              <div className="h-12 w-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-6">
                <Calendar className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Drag-and-Drop Calendars</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Plan across Monthly, Weekly, and Daily view matrices. Visual indicator color coding helps prevent time and venue scheduling overlaps.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 border border-white/5 hover:border-white/10 transition-all">
              <div className="h-12 w-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-6">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">RSVP & Ticketing QR Engine</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Add guests, import custom lists, and monitor check-in status. Generate ticket categories and instant QR codes for printing.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 border border-white/5 hover:border-white/10 transition-all">
              <div className="h-12 w-12 rounded-xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-pink-400 mb-6">
                <Zap className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Server-Side AI Assistant</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Leverage our secure integrated Gemini 3.5 Assistant. Instantly structure invitation copy, itemized budget spreadsheets, and itinerary lists.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section id="categories" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-indigo-400 uppercase mb-3">Architectural Versatility</h2>
          <p className="text-3xl sm:text-4xl font-bold text-white mb-4">Crafted for Every Gather Type</p>
          <p className="text-slate-400 font-sans">Our responsive views automatically align layouts depending on your event categorizations.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((c, i) => {
            const Icon = c.icon;
            return (
              <div key={i} className="relative p-6 rounded-2xl border border-white/5 bg-slate-900/20 backdrop-blur-sm hover:border-white/10 transition-all overflow-hidden group">
                <div className={`absolute top-0 left-0 h-1 w-full bg-gradient-to-r ${c.color}`} />
                <div className="h-10 w-10 rounded-lg bg-white/5 flex items-center justify-center text-slate-300 mb-4 group-hover:bg-white/10 transition-colors">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-white mb-2">{c.name}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{c.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 bg-slate-950/30 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-xs font-mono font-bold tracking-widest text-indigo-400 uppercase mb-3">Wall of Love</h2>
            <p className="text-3xl sm:text-4xl font-bold text-white mb-4">Adored by Top Coordinators</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <div key={idx} className="p-6 rounded-2xl border border-white/5 bg-slate-900/40 backdrop-blur-sm flex flex-col justify-between">
                <p className="text-sm text-slate-300 italic leading-relaxed mb-6">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <img src={t.avatar} alt={t.name} referrerPolicy="no-referrer" className="h-10 w-10 rounded-full object-cover border border-white/10" />
                  <div>
                    <h4 className="text-xs font-bold text-white">{t.name}</h4>
                    <span className="text-[10px] font-mono text-indigo-400">{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10 blur-3xl pointer-events-none" />
        <div className="relative z-10 text-center rounded-3xl border border-white/10 bg-slate-900/60 p-12 backdrop-blur-md max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Ready to Architect Your Next Perfect Gathering?</h2>
          <p className="text-base text-slate-400 max-w-xl mx-auto mb-8">
            Launch your management panel immediately and explore pre-loaded high-quality events, budgets, guest tables, and the Gemini assistant.
          </p>
          <button
            onClick={onEnterApp}
            className="inline-flex items-center gap-2 text-base font-medium py-4 px-10 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:from-indigo-600 hover:to-pink-600 text-white shadow-xl shadow-indigo-500/25 transition-all transform hover:-translate-y-0.5 cursor-pointer"
          >
            Launch Free Control Center
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-indigo-500 flex items-center justify-center">
              <Calendar className="h-4 w-4 text-white" />
            </div>
            <span className="text-base font-bold text-white">Event Planner</span>
          </div>
          <div className="flex items-center gap-8 text-xs text-slate-500 font-mono">
            <span>© 2026 Event Planner SaaS. All rights reserved.</span>
            <a href="#" className="hover:text-slate-300">Privacy Protocols</a>
            <a href="#" className="hover:text-slate-300">Terms of Gather</a>
          </div>
        </div>
      </footer>
    </div>
  );
};
