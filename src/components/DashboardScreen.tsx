import React, { useState } from 'react';
import { useEvents } from '../context/EventContext';
import { Event } from '../types';
import { 
  Plus, Calendar, Users, DollarSign, ListTodo, TrendingUp, AlertCircle, 
  MapPin, Clock, Tag, ArrowUpRight, ArrowRight, ShieldCheck, CheckCircle2 
} from 'lucide-react';

interface DashboardScreenProps {
  onNavigateToTab: (tab: string) => void;
  onSelectEvent: (eventId: string) => void;
  onOpenCreateModal: () => void;
}

export const DashboardScreen: React.FC<DashboardScreenProps> = ({ 
  onNavigateToTab, 
  onSelectEvent,
  onOpenCreateModal
}) => {
  const { events, guests, expenses, tasks, notifications } = useEvents();

  // Dynamic KPI analytics
  const totalEvents = events.length;
  const upcomingEvents = events.filter(e => e.status === 'Upcoming');
  const upcomingCount = upcomingEvents.length;
  const completedCount = events.filter(e => e.status === 'Completed').length;
  
  // Total guests count
  const rsvpAttending = guests.filter(g => g.rsvp === 'Attending').length;
  const totalGuests = guests.length;

  // Budgetspent sum of all expense records
  const totalBudgetSpent = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const totalBudgetPlanned = events.reduce((sum, ev) => sum + ev.budget, 0);
  const budgetUtilization = totalBudgetPlanned > 0 ? (totalBudgetSpent / totalBudgetPlanned) * 100 : 0;

  // Task Completion Rate
  const totalTasksCount = tasks.length;
  const completedTasksCount = tasks.filter(t => t.status === 'Completed').length;
  const taskCompletionRate = totalTasksCount > 0 ? Math.round((completedTasksCount / totalTasksCount) * 100) : 0;

  // Success Rate math based on (total - cancelled) / total
  const cancelledCount = events.filter(e => e.status === 'Cancelled').length;
  const successRate = totalEvents > 0 ? Math.round(((totalEvents - cancelledCount) / totalEvents) * 100) : 0;

  // Categorize for SVG distribution
  const categoriesMap: Record<string, number> = {};
  events.forEach(e => {
    categoriesMap[e.category] = (categoriesMap[e.category] || 0) + 1;
  });

  // Most active high priority events
  const priorityEvents = events.slice(0, 3);

  // Notifications live list feed (filtered first 5)
  const alertTimeline = notifications.slice(0, 5);

  return (
    <div id="dashboard_screen_root" className="space-y-8 animate-fade-in text-slate-100">
      {/* Welcome header widget */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-2xl border border-white/5 bg-slate-900/40 backdrop-blur-md">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">Event Intelligence Console</h1>
          <p className="text-xs sm:text-sm text-slate-400 font-sans mt-1">
            Real-time analytics for weddings, summits, and ambient concerts. Seeding 50+ relational mocks.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigateToTab('ai')}
            className="px-4 py-2 text-xs font-mono rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 hover:bg-indigo-500 hover:text-white transition-all cursor-pointer"
          >
            Consult AI Assistant
          </button>
          <button 
            onClick={onOpenCreateModal}
            className="flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white shadow-lg shadow-indigo-500/25 transition-all cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Create Event
          </button>
        </div>
      </div>

      {/* KPI Bento Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {/* KPI 1: Events Overview */}
        <div className="p-5 sm:p-6 rounded-2xl border border-white/5 bg-slate-900/20 backdrop-blur-sm flex flex-col justify-between group">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-mono tracking-widest text-indigo-400 uppercase">Operational Events</span>
            <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
              <Calendar className="h-4 sm:h-5 w-4 sm:w-5" />
            </div>
          </div>
          <div>
            <div className="text-2xl sm:text-4xl font-bold tracking-tight text-white mb-1 group-hover:scale-[1.02] transition-transform">
              {totalEvents}
            </div>
            <div className="flex items-center gap-2 text-[10px] sm:text-xs text-slate-400">
              <span className="text-indigo-400 font-semibold">{upcomingCount} Upcoming</span>
              <span>•</span>
              <span className="text-emerald-400 font-semibold">{completedCount} Completed</span>
            </div>
          </div>
        </div>

        {/* KPI 2: Attendees RSVPs */}
        <div className="p-5 sm:p-6 rounded-2xl border border-white/5 bg-slate-900/20 backdrop-blur-sm flex flex-col justify-between group">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-mono tracking-widest text-emerald-400 uppercase">Total Guest Count</span>
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
              <Users className="h-4 sm:h-5 w-4 sm:w-5" />
            </div>
          </div>
          <div>
            <div className="text-2xl sm:text-4xl font-bold tracking-tight text-white mb-1 group-hover:scale-[1.02] transition-transform">
              {totalGuests}
            </div>
            <div className="flex items-center gap-2 text-[10px] sm:text-xs text-slate-400">
              <span className="text-emerald-400 font-semibold">{rsvpAttending} Attending</span>
              <span>•</span>
              <span>{Math.round(((totalGuests - rsvpAttending) / (totalGuests || 1)) * 100)}% Pending</span>
            </div>
          </div>
        </div>

        {/* KPI 3: Budget Spent */}
        <div className="p-5 sm:p-6 rounded-2xl border border-white/5 bg-slate-900/20 backdrop-blur-sm flex flex-col justify-between group">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-mono tracking-widest text-purple-400 uppercase">Accumulated Budget</span>
            <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400">
              <DollarSign className="h-4 sm:h-5 w-4 sm:w-5" />
            </div>
          </div>
          <div>
            <div className="text-2xl sm:text-4xl font-bold tracking-tight text-white mb-1 group-hover:scale-[1.02] transition-transform">
              ${totalBudgetSpent.toLocaleString()}
            </div>
            <div className="flex items-center gap-2 text-[10px] sm:text-xs text-slate-400">
              <span className="text-purple-400 font-semibold">{budgetUtilization.toFixed(1)}% Ratio</span>
              <span>of ${totalBudgetPlanned.toLocaleString()} planned</span>
            </div>
          </div>
        </div>

        {/* KPI 4: Success Rate Ratio */}
        <div className="p-5 sm:p-6 rounded-2xl border border-white/5 bg-slate-900/20 backdrop-blur-sm flex flex-col justify-between group">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-mono tracking-widest text-pink-400 uppercase">Success Rating</span>
            <div className="p-2 rounded-lg bg-pink-500/10 text-pink-400">
              <TrendingUp className="h-4 sm:h-5 w-4 sm:w-5" />
            </div>
          </div>
          <div>
            <div className="text-2xl sm:text-4xl font-bold tracking-tight text-white mb-1 group-hover:scale-[1.02] transition-transform">
              {successRate}%
            </div>
            <div className="flex items-center gap-2 text-[10px] sm:text-xs text-slate-400">
              <span className="text-pink-400 font-semibold">{taskCompletionRate}% TasksDone</span>
              <span>•</span>
              <span>{cancelledCount} Cancelled</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Charts section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left chart: Event Categorisation volume (Responsive Handcrafted SVG bar chart with proper margins) */}
        <div className="p-6 rounded-2xl border border-white/5 bg-slate-900/10 backdrop-blur-md flex flex-col justify-between">
          <div className="mb-6">
            <h3 className="text-sm font-bold text-white tracking-tight">Category Distribution Ratio</h3>
            <p className="text-xs text-slate-500 font-mono">Count representation of all 52 registered event assets</p>
          </div>

          {/* SVG Bar Chart */}
          <div className="w-full h-56 flex items-end justify-between relative mt-4 px-2">
            <div className="absolute inset-x-0 bottom-6 h-px bg-white/5 border-dashed" />
            <div className="absolute inset-x-0 bottom-1/2 h-px bg-white/5 border-dashed" />
            
            {Object.entries(categoriesMap).map(([title, qty], i) => {
              // Normalized percentage height
              const maxVal = Math.max(...Object.values(categoriesMap), 1);
              const pct = (qty / maxVal) * 80; // keep headroom (80% max)
              const colors = [
                'bg-indigo-500 shadow-indigo-500/20',
                'bg-purple-500 shadow-purple-500/20',
                'bg-pink-500 shadow-pink-500/20',
                'bg-rose-500 shadow-rose-500/20',
                'bg-emerald-500 shadow-emerald-500/20',
                'bg-amber-500 shadow-amber-500/20',
                'bg-blue-500 shadow-blue-500/20'
              ];
              const color = colors[i % colors.length];

              return (
                <div key={title} className="flex flex-col items-center flex-1 mx-1 group" style={{ height: '100%' }}>
                  <div className="flex-1 w-full flex items-end justify-center relative pb-6">
                    {/* Tooltip on hover */}
                    <span className="absolute bottom-full mb-1 opacity-0 group-hover:opacity-100 bg-slate-950 text-white border border-white/10 text-[9px] py-0.5 px-1.5 rounded font-mono transition-opacity">
                      {qty} evs
                    </span>
                    <div 
                      className={`w-4 sm:w-6 rounded-t-md ${color} transition-all duration-500 hover:brightness-110 shadow-lg`} 
                      style={{ height: `${pct}%` }}
                    />
                  </div>
                  <span className="text-[9px] font-mono text-slate-500 truncate w-full text-center mt-1">
                    {title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right chart: RSVP Attenuation Metrics & Progress */}
        <div className="p-6 rounded-2xl border border-white/5 bg-slate-900/10 backdrop-blur-md flex flex-col justify-between">
          <div className="mb-4">
            <h3 className="text-sm font-bold text-white tracking-tight font-sans">Operation Health Indicator</h3>
            <p className="text-xs text-slate-500 font-mono">Real-time RSVP checklists, task lists and budgeting overdraw meters</p>
          </div>

          <div className="space-y-5 flex-1 flex flex-col justify-center">
            {/* Element 1: Task Checklist progress */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400">Deadlines Met (Tasks)</span>
                <span className="text-white font-bold">{completedTasksCount}/{totalTasksCount} ({taskCompletionRate}%)</span>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-900/80 overflow-hidden border border-white/5">
                <div className="h-full bg-indigo-500 rounded-full transition-all" style={{ width: `${taskCompletionRate}%` }} />
              </div>
            </div>

            {/* Element 2: Guest Limit Capacity */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400">RSVP Approvals</span>
                <span className="text-white font-bold">{rsvpAttending}/{totalGuests} ({Math.round((rsvpAttending / (totalGuests || 1)) * 100)}%)</span>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-900/80 overflow-hidden border border-white/5">
                <div className="h-full bg-emerald-500 rounded-full transition-all" style={{ width: `${Math.round((rsvpAttending / (totalGuests || 1)) * 100)}%` }} />
              </div>
            </div>

            {/* Element 3: Budget Remaining */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400">Budget Spent</span>
                <span className="text-white font-bold">${totalBudgetSpent.toLocaleString()} / ${totalBudgetPlanned.toLocaleString()}</span>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-900/80 overflow-hidden border border-white/5">
                <div className={`h-full rounded-full transition-all ${budgetUtilization > 90 ? 'bg-rose-500' : 'bg-purple-500'}`} style={{ width: `${Math.min(budgetUtilization, 100)}%` }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Grid: Recent Highlights list & Notifications timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Core highlight: Recent Events (2 cols) */}
        <div className="lg:col-span-2 p-6 rounded-2xl border border-white/5 bg-slate-900/10 backdrop-blur-md">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-white">Curated Highlight Portfolio</h3>
              <p className="text-xs text-slate-500 font-mono">Prominent high-budget weddings and conferences</p>
            </div>
            <button 
              onClick={() => onNavigateToTab('events')} 
              className="text-[10px] font-mono flex items-center gap-1 text-indigo-400 hover:text-indigo-300"
            >
              All Events ({totalEvents})
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>

          <div className="divide-y divide-white/5">
            {priorityEvents.map((e) => {
              const evGuests = guests.filter(g => g.eventId === e.id);
              const attendingCount = evGuests.filter(g => g.rsvp === 'Attending').length;
              const evExpenses = expenses.filter(ex => ex.eventId === e.id).reduce((sum, item) => sum + item.amount, 0);

              return (
                <div 
                  key={e.id} 
                  className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 first:pt-0 last:pb-0 hover:bg-white/[0.01] px-2 rounded-xl transition-all"
                >
                  <div className="flex items-center gap-3">
                    <img 
                      src={e.image} 
                      alt={e.title} 
                      referrerPolicy="no-referrer"
                      className="h-12 w-12 rounded-lg object-cover border border-white/10" 
                    />
                    <div>
                      <h4 
                        onClick={() => onSelectEvent(e.id)}
                        className="text-xs font-bold text-white hover:text-indigo-400 cursor-pointer transition-colors"
                      >
                        {e.title}
                      </h4>
                      <div className="flex items-center gap-2 mt-1 text-[10px] text-slate-500 font-mono">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-2.5 w-2.5" />
                          {e.venue}
                        </span>
                        <span>•</span>
                        <span>{e.date}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-6 text-right">
                    <div className="flex items-center gap-4 text-xs font-mono">
                      <div>
                        <span className="block text-[8px] text-slate-500 uppercase">RSVPs</span>
                        <span className="text-white font-semibold">{attendingCount} / {e.guestLimit}</span>
                      </div>
                      <div>
                        <span className="block text-[8px] text-slate-500 uppercase">Expenses</span>
                        <span className="text-white font-semibold">${evExpenses.toLocaleString()}</span>
                      </div>
                    </div>

                    <span className={`inline-block text-[9px] px-2.5 py-1 rounded-full font-mono ${
                      e.status === 'Upcoming' ? 'bg-indigo-500/10 text-indigo-300' :
                      e.status === 'Ongoing' ? 'bg-emerald-500/10 text-emerald-300 animate-pulse' :
                      e.status === 'Completed' ? 'bg-slate-500/10 text-slate-300' :
                      'bg-rose-500/10 text-rose-300'
                    }`}>
                      {e.status}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Live Notification activity timeline Feed (1 col) */}
        <div className="p-6 rounded-2xl border border-white/5 bg-slate-900/10 backdrop-blur-md">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-white">Platform Activity Timeline</h3>
              <p className="text-xs text-slate-500 font-mono">Real-time task and budget alerts</p>
            </div>
            <span className="text-[9px] font-mono bg-indigo-500/10 text-indigo-300 px-2 py-0.5 rounded-full">
              LIVE Feed
            </span>
          </div>

          <div className="space-y-4">
            {alertTimeline.length > 0 ? (
              alertTimeline.map((item) => (
                <div key={item.id} className="text-xs p-3 rounded-lg border border-white/5 bg-slate-950/40 relative">
                  <div className="flex items-start gap-2.5">
                    <span className={`flex h-1.5 w-1.5 rounded-full mt-1 ${
                      item.type === 'budget' || item.message.includes('🚨') ? 'bg-rose-400' :
                      item.type === 'rsvp' ? 'bg-emerald-400' :
                      item.type === 'task' ? 'bg-indigo-500' : 'bg-purple-400'
                    }`} />
                    <div className="flex-1">
                      <p className="text-slate-300 leading-relaxed font-sans">{item.message}</p>
                      <span className="block text-[8px] font-mono text-slate-500 mt-1">
                        {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-slate-500 font-mono text-xs">
                No recent activity logged.
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
