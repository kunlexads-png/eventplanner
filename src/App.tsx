import React, { useState } from 'react';
import { EventProvider, useEvents } from './context/EventContext';
import { LandingPage } from './components/LandingPage';
import { DashboardScreen } from './components/DashboardScreen';
import { EventsScreen } from './components/EventsScreen';
import { CalendarScreen } from './components/CalendarScreen';
import { GuestsScreen } from './components/GuestsScreen';
import { BudgetScreen } from './components/BudgetScreen';
import { VendorsScreen } from './components/VendorsScreen';
import { TasksScreen } from './components/TasksScreen';
import { TicketingScreen } from './components/TicketingScreen';
import { GalleryScreen } from './components/GalleryScreen';
import { AIScreen } from './components/AIScreen';
import { SettingsScreen } from './components/SettingsScreen';
import { 
  Plus, Calendar as CalIcon, Users, DollarSign, Award, Grid, Briefcase, 
  Settings as SetIcon, Sparkles, Image as ImgIcon, Bell, Home, AlignLeft, Bot, LogOut, Ticket
} from 'lucide-react';

type RootView = 'landing' | 'workspace';
type WorkspaceTab = 
  | 'dashboard' 
  | 'events' 
  | 'calendar' 
  | 'guests' 
  | 'budget' 
  | 'vendors' 
  | 'tasks' 
  | 'ticketing' 
  | 'gallery' 
  | 'ai' 
  | 'settings';

function MainApplicationContent() {
  const { notifications, clearNotifications, events } = useEvents();

  // Navigation states
  const [currentRoot, setCurrentRoot] = useState<RootView>('landing');
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('dashboard');

  // Multi-screen deep references
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [isOpenCreateModal, setIsOpenCreateModal] = useState(false);

  // Notifications modal / drawer toggle
  const [isOpenNotifications, setIsOpenNotifications] = useState(false);
  
  // Mobile sidebar drawer
  const [isOpenMobileMenu, setIsOpenMobileMenu] = useState(false);

  // Quick Action triggers
  const handleDrillEvent = (eventId: string) => {
    setSelectedEventId(eventId);
    setActiveTab('events');
    setIsOpenMobileMenu(false);
  };

  const handleOpenGlobalEventCreate = () => {
    setSelectedEventId(null);
    setActiveTab('events');
    setIsOpenCreateModal(true);
    setIsOpenMobileMenu(false);
  };

  // Nav configuration
  const menuItems = [
    { id: 'dashboard' as WorkspaceTab, label: 'Analytics Panel', icon: Grid },
    { id: 'events' as WorkspaceTab, label: 'Events Catalog', icon: CalIcon },
    { id: 'calendar' as WorkspaceTab, label: 'Gregorian Calendar', icon: CalIcon },
    { id: 'guests' as WorkspaceTab, label: 'Attendee Registry', icon: Users },
    { id: 'budget' as WorkspaceTab, label: 'Financial Budget', icon: DollarSign },
    { id: 'vendors' as WorkspaceTab, label: 'Partner Directory', icon: Briefcase },
    { id: 'tasks' as WorkspaceTab, label: 'Milestone Tasks', icon: Award },
    { id: 'ticketing' as WorkspaceTab, label: 'Pass Ticketing', icon: Ticket },
    { id: 'gallery' as WorkspaceTab, label: 'Gallery Albums', icon: ImgIcon },
    { id: 'ai' as WorkspaceTab, label: 'Gemini Advisor', icon: Bot },
    { id: 'settings' as WorkspaceTab, label: 'Settings', icon: SetIcon },
  ];

  if (currentRoot === 'landing') {
    return (
      <LandingPage 
        onEnterWorkspace={() => setCurrentRoot('workspace')} 
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex font-sans overflow-x-hidden relative">
      
      {/* 1. SIDEBAR NAVIGATION PANEL (DESKTOP) */}
      <aside className="hidden lg:flex flex-col justify-between w-64 bg-slate-900 border-r border-white/5 p-5 shrink-0 z-30">
        <div className="space-y-6">
          
          {/* Workspace Title */}
          <div className="flex items-center gap-2.5 pb-5 border-b border-white/5">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center text-slate-950 font-bold text-sm shadow-md">
              C
            </div>
            <div>
              <h1 className="text-xs font-bold tracking-tight text-white leading-normal uppercase">Cosmic Organizer</h1>
              <p className="text-[9px] font-mono text-slate-500 uppercase">Enterprise SaaS v2</p>
            </div>
          </div>

          {/* Quick Action Trigger */}
          <button
            onClick={handleOpenGlobalEventCreate}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white shadow-md transition-all cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            Plan New Event
          </button>

          {/* Sidebar Menu items */}
          <nav className="space-y-1">
            {menuItems.map((item) => {
              const IconComp = item.icon;
              const isActive = activeTab === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    if (item.id !== 'events') setSelectedEventId(null); // clean navigation scope
                  }}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-left text-xs transition-colors cursor-pointer ${
                    isActive 
                      ? 'bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 font-bold' 
                      : 'border border-transparent text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <IconComp className={`h-4.5 w-4.5 ${isActive ? 'text-indigo-400' : 'text-slate-500'}`} />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Exit back to Guest Landing Page */}
        <div className="pt-4 border-t border-white/5">
          <button
            onClick={() => setCurrentRoot('landing')}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-left text-xs text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
          >
            <LogOut className="h-4.5 w-4.5 text-rose-500" />
            Exit Workspace
          </button>
        </div>

      </aside>

      {/* 2. MOBILE HEADER & NAVIGATION DRAWER */}
      <div className="lg:hidden absolute top-0 left-0 w-full h-14 bg-slate-900 border-b border-white/5 z-40 px-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setIsOpenMobileMenu(!isOpenMobileMenu)}
            className="p-1 text-slate-300 hover:text-white"
          >
            <AlignLeft className="h-6 w-6" />
          </button>
          <span className="text-xs font-extrabold uppercase font-mono tracking-widest text-indigo-400">Workspace Hub</span>
        </div>
        
        {/* Mobile Bell and Exit */}
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsOpenNotifications(!isOpenNotifications)}
            className="p-1 relative text-slate-400"
          >
            <Bell className="h-5 w-5" />
            {notifications.length > 0 && (
              <span className="absolute -top-1 -right-1 h-3.5 w-3.5 rounded-full bg-indigo-500 text-[8px] font-mono text-slate-950 font-bold flex items-center justify-center">
                {notifications.length}
              </span>
            )}
          </button>
          
          <button 
            onClick={() => setCurrentRoot('landing')}
            className="text-slate-400 hover:text-rose-400"
          >
            <LogOut className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Mobile Drawered Navigation menu */}
      {isOpenMobileMenu && (
        <div className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-md flex flex-col p-6 space-y-6 animate-fade-in lg:hidden">
          <div className="flex items-center justify-between pb-4 border-b border-white/5">
            <span className="text-sm font-extrabold font-mono text-indigo-300">Navigation Matrix</span>
            <button 
              onClick={() => setIsOpenMobileMenu(false)}
              className="text-slate-500 font-bold text-lg"
            >
              ×
            </button>
          </div>

          <nav className="flex-1 space-y-2">
            {menuItems.map((item) => {
              const IconComp = item.icon;
              const isActive = activeTab === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsOpenMobileMenu(false);
                    if (item.id !== 'events') setSelectedEventId(null);
                  }}
                  className={`w-full flex items-center gap-3.5 p-3 rounded-xl text-left text-xs font-mono font-bold ${
                    isActive ? 'bg-indigo-500 text-slate-950' : 'text-slate-300 hover:bg-slate-900'
                  }`}
                >
                  <IconComp className="h-4.5 w-4.5" />
                  {item.label}
                </button>
              );
            })}
          </nav>

          <button
            onClick={() => {
              setCurrentRoot('landing');
              setIsOpenMobileMenu(false);
            }}
            className="w-full text-center py-2.5 rounded-xl border border-rose-500/35 text-rose-300 font-bold text-xs"
          >
            Exit Workspace Catalog
          </button>
        </div>
      )}

      {/* 3. PRIMARY MAIN CONSOLE CONTENT */}
      <main className="flex-1 flex flex-col min-w-0 pt-14 lg:pt-0">
        
        {/* Desktop top-bar dashboard header */}
        <header className="hidden lg:flex items-center justify-between h-16 bg-slate-900/40 border-b border-white/5 px-8">
          <div className="flex items-center gap-2">
            <Home className="h-4 w-4 text-slate-600" />
            <span className="text-[10px] sm:text-xs font-mono text-slate-500 uppercase tracking-widest">Workspace</span>
            <span className="text-[9px] text-slate-600">/</span>
            <span className="text-[10px] sm:text-xs font-mono text-indigo-400 uppercase tracking-widest">{activeTab} screen</span>
          </div>

          <div className="flex items-center gap-4">
            
            {/* Live status indicators */}
            <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-slate-900 border border-white/5 text-[9px] font-mono text-slate-400">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 animate-pulse" />
              <span>UTC Connected</span>
            </div>

            {/* Notification triggers widget */}
            <div className="relative">
              <button 
                onClick={() => setIsOpenNotifications(!isOpenNotifications)}
                className="p-2 rounded-xl bg-slate-900 border border-white/5 text-slate-400 hover:text-white transition-colors cursor-pointer"
                id="workspace_alert_bell"
              >
                <Bell className="h-4 w-4" />
                {notifications.length > 0 && (
                  <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-indigo-500 text-[8px] font-bold text-slate-950 flex items-center justify-center font-mono animate-bounce">
                    {notifications.length}
                  </span>
                )}
              </button>

              {/* Notification dropdown drawer */}
              {isOpenNotifications && (
                <div className="absolute right-0 mt-2.5 w-80 rounded-2xl border border-white/10 bg-slate-900 p-4 shadow-2xl z-40 space-y-3.5 animate-fade-in text-xs">
                  <div className="flex items-center justify-between pb-2 border-b border-white/5">
                    <span className="font-bold text-slate-100">Live Workspace Reminders</span>
                    <button 
                      onClick={() => {
                        clearNotifications();
                        setIsOpenNotifications(false);
                      }}
                      className="text-[10px] font-mono text-indigo-400 hover:text-indigo-300"
                    >
                      Dismiss ({notifications.length})
                    </button>
                  </div>

                  <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                    {notifications.length > 0 ? (
                      notifications.map((not) => (
                        <div key={not.id} className="p-2.5 rounded bg-slate-950/40 border border-white/5 flex items-start gap-2 text-[10px] text-slate-300">
                          <span className="mt-0.5">🔔</span>
                          <p className="flex-1 leading-normal font-sans">{not.message}</p>
                        </div>
                      ))
                    ) : (
                      <p className="py-6 text-center text-slate-500 italic font-mono text-[10px]">No unread alerts checkin lines.</p>
                    )}
                  </div>
                </div>
              )}

            </div>

          </div>
        </header>

        {/* Dynamic Inner Tab View Router Container */}
        <div className="flex-1 p-4 sm:p-8 overflow-y-auto max-w-7xl mx-auto w-full pb-16">
          {activeTab === 'dashboard' && (
            <DashboardScreen 
              onSelectEvent={handleDrillEvent}
            />
          )}

          {activeTab === 'events' && (
            <EventsScreen 
              selectedEventId={selectedEventId}
              onSelectEvent={setSelectedEventId}
              isOpenCreateModal={isOpenCreateModal}
              onSetOpenCreateModal={setIsOpenCreateModal}
            />
          )}

          {activeTab === 'calendar' && (
            <CalendarScreen 
              onSelectEvent={handleDrillEvent}
            />
          )}

          {activeTab === 'guests' && <GuestsScreen />}

          {activeTab === 'budget' && <BudgetScreen />}

          {activeTab === 'vendors' && <VendorsScreen />}

          {activeTab === 'tasks' && <TasksScreen />}

          {activeTab === 'ticketing' && <TicketingScreen />}

          {activeTab === 'gallery' && <GalleryScreen />}

          {activeTab === 'ai' && <AIScreen />}

          {activeTab === 'settings' && <SettingsScreen />}
        </div>

      </main>

    </div>
  );
}

export default function App() {
  return (
    <EventProvider>
      <MainApplicationContent />
    </EventProvider>
  );
}
