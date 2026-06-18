import React, { useState } from 'react';
import { useEvents } from '../context/EventContext';
import { Event, EventCategory, EventStatus } from '../types';
import { 
  Search, Filter, Plus, Calendar, MapPin, Users, DollarSign, Edit, Trash, Copy, 
  ArrowLeft, CheckCircle2, AlertTriangle, Clock, Sparkles, FolderOpen, QrCode, FileText 
} from 'lucide-react';

interface EventsScreenProps {
  selectedEventId: string | null;
  onSelectEvent: (eventId: string | null) => void;
  isOpenCreateModal: boolean;
  onSetOpenCreateModal: (isOpen: boolean) => void;
}

export const EventsScreen: React.FC<EventsScreenProps> = ({
  selectedEventId,
  onSelectEvent,
  isOpenCreateModal,
  onSetOpenCreateModal
}) => {
  const { 
    events, guests, expenses, tasks, tickets, gallery,
    addEvent, updateEvent, deleteEvent, duplicateEvent,
    addGuest, addExpense, deleteExpense, addTask, updateTask, deleteGuest
  } = useEvents();

  // Search, filter, and sort states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<EventCategory | 'All'>('All');
  const [selectedStatus, setSelectedStatus] = useState<EventStatus | 'All'>('All');
  const [sortOrder, setSortOrder] = useState<'date-asc' | 'date-desc' | 'budget-desc'>('date-desc');

  // Form states (Create & Edit)
  const [isEditing, setIsEditing] = useState(false);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);

  // Modal / Form input states
  const [formTitle, setFormTitle] = useState('');
  const [formDesc, setFormDesc] = useState('');
  const [formDate, setFormDate] = useState('2026-06-20');
  const [formTime, setFormTime] = useState('18:00');
  const [formVenue, setFormVenue] = useState('');
  const [formCategory, setFormCategory] = useState<EventCategory>('Social');
  const [formOrganizer, setFormOrganizer] = useState('');
  const [formBudget, setFormBudget] = useState(10000);
  const [formGuestLimit, setFormGuestLimit] = useState(100);
  const [formStatus, setFormStatus] = useState<EventStatus>('Upcoming');
  const [formImage, setFormImage] = useState('https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80');

  // Interactive sheet detail additions (for single event focus state)
  const [tempGuestName, setTempGuestName] = useState('');
  const [tempGuestEmail, setTempGuestEmail] = useState('');
  const [tempGuestRsvp, setTempGuestRsvp] = useState<'Attending' | 'Pending' | 'Declined'>('Attending');

  const [tempExpenseName, setTempExpenseName] = useState('');
  const [tempExpenseAmount, setTempExpenseAmount] = useState(150);
  const [tempExpenseCat, setTempExpenseCat] = useState<'Venue' | 'Catering' | 'Decorations' | 'Marketing' | 'Entertainment' | 'Miscellaneous'>('Catering');

  const [tempTaskTitle, setTempTaskTitle] = useState('');
  const [tempTaskPriority, setTempTaskPriority] = useState<'Low' | 'Medium' | 'High'>('Medium');
  const [tempTaskAssignee, setTempTaskAssignee] = useState('');

  // Find currently active drilled event
  const currentEvent = events.find(e => e.id === selectedEventId);

  // Form open overrides
  const handleOpenCreateForm = () => {
    setIsEditing(false);
    setFormTitle('');
    setFormDesc('');
    setFormDate('2026-06-20');
    setFormTime('18:00');
    setFormVenue('');
    setFormCategory('Social');
    setFormOrganizer('');
    setFormBudget(15000);
    setFormGuestLimit(150);
    setFormStatus('Upcoming');
    setFormImage('https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80');
    onSetOpenCreateModal(true);
  };

  const handleOpenEditForm = (ev: Event) => {
    setIsEditing(true);
    setEditingEvent(ev);
    setFormTitle(ev.title);
    setFormDesc(ev.description);
    setFormDate(ev.date);
    setFormTime(ev.time);
    setFormVenue(ev.venue);
    setFormCategory(ev.category);
    setFormOrganizer(ev.organizer);
    setFormBudget(ev.budget);
    setFormGuestLimit(ev.guestLimit);
    setFormStatus(ev.status);
    setFormImage(ev.image);
    onSetOpenCreateModal(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const eventPayload = {
      title: formTitle || 'Untitled Event',
      description: formDesc || 'No description provided.',
      date: formDate,
      time: formTime,
      venue: formVenue || 'TBD Venue',
      image: formImage || 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80',
      organizer: formOrganizer || 'System Planner',
      category: formCategory,
      budget: Number(formBudget),
      guestLimit: Number(formGuestLimit),
      status: formStatus
    };

    if (isEditing && editingEvent) {
      updateEvent({ ...eventPayload, id: editingEvent.id });
    } else {
      const created = addEvent(eventPayload);
      onSelectEvent(created.id); // auto drill details!
    }
    onSetOpenCreateModal(false);
  };

  // Drilled elements logic helper
  const handleAddGuestLocal = () => {
    if (!selectedEventId || !tempGuestName) return;
    addGuest({
      eventId: selectedEventId,
      name: tempGuestName,
      email: tempGuestEmail || `${tempGuestName.toLowerCase().replace(/[^a-z]/g, '')}@example.com`,
      phone: '+1 (555) 012-3456',
      rsvp: tempGuestRsvp,
      notes: ''
    });
    setTempGuestName('');
    setTempGuestEmail('');
  };

  const handleAddExpenseLocal = () => {
    if (!selectedEventId || !tempExpenseName) return;
    addExpense({
      eventId: selectedEventId,
      name: tempExpenseName,
      amount: Number(tempExpenseAmount),
      category: tempExpenseCat
    });
    setTempExpenseName('');
    setTempExpenseAmount(150);
  };

  const handleAddTaskLocal = () => {
    if (!selectedEventId || !tempTaskTitle) return;
    addTask({
      eventId: selectedEventId,
      title: tempTaskTitle,
      status: 'Pending',
      priority: tempTaskPriority,
      deadline: currentEvent ? currentEvent.date : '2026-06-30',
      assignedTo: tempTaskAssignee || 'Team Member'
    });
    setTempTaskTitle('');
    setTempTaskAssignee('');
  };

  // Simulated ticket output
  const handleExportTicketReport = () => {
    alert(`Generating high-quality PDF Report checklist for "${currentEvent?.title}"...\n\n- Calculated Guest RSVP limits\n- QR register barcodes verified\n- Total spent to-date: $${expenses.filter(ex=>ex.eventId===selectedEventId).reduce((s,i)=>s+i.amount, 0).toLocaleString()}`);
  };

  // Render Category specific visual icons
  const getCategoryIcon = (cat: EventCategory) => {
    return '📅';
  };

  // Processing filters
  const filteredEvents = events.filter(e => {
    const matchesSearch = e.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          e.venue.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          e.organizer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || e.category === selectedCategory;
    const matchesStatus = selectedStatus === 'All' || e.status === selectedStatus;
    
    return matchesSearch && matchesCategory && matchesStatus;
  }).sort((a, b) => {
    if (sortOrder === 'date-asc') return new Date(a.date).getTime() - new Date(b.date).getTime();
    if (sortOrder === 'date-desc') return new Date(b.date).getTime() - new Date(a.date).getTime();
    if (sortOrder === 'budget-desc') return b.budget - a.budget;
    return 0;
  });

  return (
    <div id="events_panel_root" className="space-y-6 text-slate-100 animate-fade-in">
      
      {/* 1. Drill-down EVENT DETAIL FOCUS VIEW */}
      {selectedEventId && currentEvent ? (
        <div className="space-y-6">
          {/* Top navigation back link */}
          <div className="flex items-center justify-between">
            <button 
              onClick={() => onSelectEvent(null)}
              className="flex items-center gap-2 text-xs font-mono text-indigo-400 hover:text-indigo-300 py-2 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Catalog list ({filteredEvents.length} events matching)
            </button>
            <div className="flex items-center gap-2">
              <button
                onClick={() => duplicateEvent(currentEvent.id)}
                className="p-2 rounded-lg bg-slate-900 border border-white/5 hover:border-white/10 text-slate-300 text-xs flex items-center gap-1.5 cursor-pointer"
                title="Clone Event"
              >
                <Copy className="h-4 w-4" />
                Clone Info
              </button>
              <button
                onClick={() => handleOpenEditForm(currentEvent)}
                className="p-2 rounded-lg bg-slate-900 border border-white/5 hover:border-white/10 text-slate-300 text-xs flex items-center gap-1.5 cursor-pointer"
              >
                <Edit className="h-4 w-4" />
                Modify
              </button>
              <button
                onClick={() => {
                  if (confirm("Are you sure you want to completely delete this event? This will erase all connected RSVPs, budgets, and tasks.")) {
                    deleteEvent(currentEvent.id);
                    onSelectEvent(null);
                  }
                }}
                className="p-2 rounded-lg bg-rose-950/40 border border-rose-500/20 hover:border-rose-500/40 text-rose-300 text-xs flex items-center gap-1.5 cursor-pointer"
              >
                <Trash className="h-4 w-4" />
                Delete
              </button>
            </div>
          </div>

          {/* Combined Glass Title Block */}
          <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-slate-900/40 backdrop-blur-md">
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 to-transparent z-10" />
            <img 
              src={currentEvent.image} 
              alt={currentEvent.title} 
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover opacity-30" 
            />
            
            <div className="relative z-20 p-6 md:p-8 space-y-4 max-w-4xl">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <span className="inline-block text-[10px] font-mono bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-3 py-1 rounded-full w-max">
                  {currentEvent.category} • Client Focus
                </span>
                <span className={`inline-block text-[10px] px-2.5 py-1 rounded-full font-mono w-max ${
                  currentEvent.status === 'Upcoming' ? 'bg-indigo-500/10 text-indigo-300' :
                  currentEvent.status === 'Ongoing' ? 'bg-emerald-500/10 text-emerald-300 animate-pulse' :
                  currentEvent.status === 'Completed' ? 'bg-slate-500/10 text-slate-400' : 'bg-rose-500/10 text-rose-300'
                }`}>
                  {currentEvent.status}
                </span>
              </div>
              
              <h2 className="text-xl sm:text-3xl font-bold tracking-tight text-white">{currentEvent.title}</h2>
              <p className="text-sm text-slate-300 leading-relaxed max-w-3xl">{currentEvent.description}</p>
              
              {/* Event meta tags */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-white/5 text-xs font-mono">
                <div>
                  <span className="block text-[9px] text-slate-500 uppercase">Organizer Host</span>
                  <span className="text-white font-medium">{currentEvent.organizer}</span>
                </div>
                <div>
                  <span className="block text-[9px] text-slate-500 uppercase">Scheduled Date/Time</span>
                  <span className="text-white font-medium flex items-center gap-1">
                    <Clock className="h-3 w-3 text-indigo-400" />
                    {currentEvent.date} @ {currentEvent.time}
                  </span>
                </div>
                <div>
                  <span className="block text-[9px] text-slate-500 uppercase">Venue Stage Location</span>
                  <span className="text-white font-medium flex items-center gap-1">
                    <MapPin className="h-3 w-3 text-emerald-400" />
                    {currentEvent.venue}
                  </span>
                </div>
                <div>
                  <span className="block text-[9px] text-slate-500 uppercase">Planned Budget</span>
                  <span className="text-indigo-300 font-bold">${currentEvent.budget.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Grid Layout of Event Modules (RSVP, Task, Budget, Ticket code) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

            {/* Sub-card 1: Guest RSVP registrations inside focus event */}
            <div className="p-5 rounded-xl border border-white/5 bg-slate-900/20 backdrop-blur-sm space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/5">
                <h3 className="text-xs font-mono font-bold tracking-wider text-emerald-400 uppercase">Attendee registry ({guests.filter(g=>g.eventId===selectedEventId).length})</h3>
                <span className="text-[10px] font-mono text-slate-500">Max limit: {currentEvent.guestLimit}</span>
              </div>
              
              {/* Simple Add guest inline form */}
              <div className="space-y-2 p-3 bg-slate-950/40 rounded-lg">
                <p className="text-[10px] font-mono text-slate-400">Add Guest Register</p>
                <input 
                  type="text" 
                  value={tempGuestName} 
                  onChange={(e)=>setTempGuestName(e.target.value)}
                  placeholder="Guest Full Name..." 
                  className="w-full text-xs bg-slate-900 border border-white/10 rounded p-1.5 text-white"
                />
                <div className="flex gap-2">
                  <select 
                    value={tempGuestRsvp} 
                    onChange={(e)=>setTempGuestRsvp(e.target.value as any)}
                    className="text-[10px] bg-slate-900 border border-white/10 rounded p-1 text-slate-300 flex-1"
                  >
                    <option value="Attending">Attending</option>
                    <option value="Pending">Pending</option>
                    <option value="Declined">Declined</option>
                  </select>
                  <button 
                    onClick={handleAddGuestLocal}
                    disabled={!tempGuestName}
                    className="text-[10px] px-3.5 py-1 rounded bg-emerald-500 text-slate-950 font-bold hover:bg-emerald-600 disabled:opacity-45 cursor-pointer"
                  >
                    Register
                  </button>
                </div>
              </div>

              {/* Guest list scrollable */}
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {guests.filter(g => g.eventId === selectedEventId).length > 0 ? (
                  guests.filter(g => g.eventId === selectedEventId).map((g) => (
                    <div key={g.id} className="flex items-center justify-between text-xs p-2 rounded bg-slate-950/25 border border-white/5">
                      <div>
                        <span className="font-semibold block truncate max-w-[130px]">{g.name}</span>
                        <span className="text-[8px] font-mono text-slate-500 block truncate max-w-[130px]">{g.email}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`text-[8px] font-mono px-2 py-0.5 rounded ${
                          g.rsvp === 'Attending' ? 'bg-emerald-500/10 text-emerald-300' :
                          g.rsvp === 'Pending' ? 'bg-amber-500/10 text-amber-300' :
                          'bg-slate-500/10 text-slate-400'
                        }`}>
                          {g.rsvp}
                        </span>
                        <button 
                          onClick={() => deleteGuest(g.id)}
                          className="text-slate-500 hover:text-rose-400"
                        >
                          ×
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-[10px] text-slate-500 italic py-4 text-center font-mono">No registered guest ledger found.</p>
                )}
              </div>
            </div>

            {/* Sub-card 2: Expense Invoice list inside focus event */}
            <div className="p-5 rounded-xl border border-white/5 bg-slate-900/20 backdrop-blur-sm space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/5">
                <h3 className="text-xs font-mono font-bold tracking-wider text-purple-400 uppercase">Itemized Invoices</h3>
                <span className="text-purple-300 text-xs font-bold font-mono">
                  ${expenses.filter(ex => ex.eventId === selectedEventId).reduce((s,i)=>s+i.amount, 0).toLocaleString()}
                </span>
              </div>

              {/* Inline expense addition */}
              <div className="space-y-2 p-3 bg-slate-950/40 rounded-lg">
                <p className="text-[10px] font-mono text-slate-400">Log Item Charge</p>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    value={tempExpenseName} 
                    onChange={(e)=>setTempExpenseName(e.target.value)}
                    placeholder="Invoice name/Caterer fee..." 
                    className="flex-1 text-xs bg-slate-900 border border-white/10 rounded p-1 text-white"
                  />
                  <input 
                    type="number" 
                    value={tempExpenseAmount} 
                    onChange={(e)=>setTempExpenseAmount(Number(e.target.value))}
                    className="w-16 text-xs bg-slate-900 border border-white/10 rounded p-1 text-white text-center font-mono"
                  />
                </div>
                <div className="flex gap-2">
                  <select 
                    value={tempExpenseCat}
                    onChange={(e)=>setTempExpenseCat(e.target.value as any)}
                    className="text-[10px] bg-slate-900 border border-white/10 rounded p-1 text-slate-300 flex-1"
                  >
                    <option value="Venue">Venue</option>
                    <option value="Catering">Catering</option>
                    <option value="Decorations">Decorations</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Entertainment">Entertainment</option>
                    <option value="Miscellaneous">Miscellaneous</option>
                  </select>
                  <button 
                    onClick={handleAddExpenseLocal}
                    disabled={!tempExpenseName}
                    className="text-[10px] px-3 py-1 rounded bg-purple-500 text-slate-950 font-bold hover:bg-purple-600 disabled:opacity-45 cursor-pointer"
                  >
                    Post Cost
                  </button>
                </div>
              </div>

              {/* Expense list scrollable */}
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {expenses.filter(ex => ex.eventId === selectedEventId).length > 0 ? (
                  expenses.filter(ex => ex.eventId === selectedEventId).map((e) => (
                    <div key={e.id} className="flex items-center justify-between text-xs p-2 rounded bg-slate-950/25 border border-white/5">
                      <div className="truncate pr-2">
                        <span className="font-semibold block truncate max-w-[120px]">{e.name}</span>
                        <span className="text-[8px] font-mono text-purple-400 block">{e.category}</span>
                      </div>
                      <div className="flex items-center gap-2 font-mono">
                        <span className="text-white font-bold">${e.amount.toLocaleString()}</span>
                        <button 
                          onClick={() => deleteExpense(e.id)}
                          className="text-slate-500 hover:text-rose-400"
                        >
                          ×
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-[10px] text-slate-500 italic py-4 text-center font-mono">No logged invoices yet.</p>
                )}
              </div>
            </div>

            {/* Sub-card 3: Task Checklist inside focus event */}
            <div className="p-5 rounded-xl border border-white/5 bg-slate-900/20 backdrop-blur-sm space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/5">
                <h3 className="text-xs font-mono font-bold tracking-wider text-indigo-400 uppercase font-sans">Deadlines Checklist</h3>
                <span className="text-[10px] font-mono text-slate-500">
                  {tasks.filter(t=>t.eventId===selectedEventId && t.status==='Completed').length}/{tasks.filter(t=>t.eventId===selectedEventId).length} Done
                </span>
              </div>

              {/* Inline task template */}
              <div className="space-y-2 p-3 bg-slate-950/40 rounded-lg">
                <p className="text-[10px] font-mono text-slate-400">Schedule Chore</p>
                <input 
                  type="text" 
                  value={tempTaskTitle} 
                  onChange={(e)=>setTempTaskTitle(e.target.value)}
                  placeholder="Task title..." 
                  className="w-full text-xs bg-slate-900 border border-white/10 rounded p-1.5 text-white"
                />
                <div className="flex gap-2">
                  <select 
                    value={tempTaskPriority}
                    onChange={(e)=>setTempTaskPriority(e.target.value as any)}
                    className="text-[10px] bg-slate-900 border border-white/10 rounded p-1 text-slate-300 flex-1"
                  >
                    <option value="Low">Low Priority</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High Priority</option>
                  </select>
                  <button 
                    onClick={handleAddTaskLocal}
                    disabled={!tempTaskTitle}
                    className="text-[10px] px-3.5 py-1 rounded bg-indigo-500 text-slate-950 font-bold hover:bg-indigo-600 disabled:opacity-45 cursor-pointer"
                  >
                    Add Task
                  </button>
                </div>
              </div>

              {/* Tasks list scrollable */}
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {tasks.filter(t => t.eventId === selectedEventId).length > 0 ? (
                  tasks.filter(t => t.eventId === selectedEventId).map((task) => (
                    <div key={task.id} className="flex items-center justify-between text-xs p-2 rounded bg-slate-950/25 border border-white/5">
                      <div className="flex items-center gap-2 flex-1 pr-2">
                        <input 
                          type="checkbox" 
                          checked={task.status === 'Completed'}
                          onChange={() => updateTask({
                            ...task,
                            status: task.status === 'Completed' ? 'Pending' : 'Completed'
                          })}
                          className="rounded border-white/10 bg-slate-900 text-indigo-500 focus:ring-0 cursor-pointer"
                        />
                        <span className={`truncate max-w-[120px] ${task.status === 'Completed' ? 'line-through text-slate-500' : 'text-slate-300'}`}>
                          {task.title}
                        </span>
                      </div>
                      <span className={`text-[8px] font-mono px-1.5 py-0.5 rounded ${
                        task.priority === 'High' ? 'bg-rose-500/10 text-rose-300' : 'bg-slate-500/10 text-slate-400'
                      }`}>
                        {task.priority}
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="text-[10px] text-indigo-400/50 italic py-4 text-center font-mono">No tasks scheduled.</p>
                )}
              </div>
            </div>

          </div>

          {/* Ticket QR and Report generator action element */}
          <div className="p-6 rounded-2xl border border-indigo-500/10 bg-indigo-500/5 backdrop-blur-sm flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-xl">
                <QrCode className="h-8 w-8" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">Event Ticket Registry is Active</h4>
                <p className="text-xs text-slate-400 font-sans">Ticketing tier General Admission and scanning QR triggers are compiled.</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button 
                onClick={handleExportTicketReport}
                className="flex items-center gap-2 px-4 py-2 text-xs font-mono rounded-lg border border-indigo-500/35 bg-indigo-500/10 text-indigo-300 hover:bg-indigo-500 hover:text-white transition-all cursor-pointer"
              >
                <FileText className="h-3.5 w-3.5" />
                Export PDF Report
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* 2. PUBLIC/ADMIN CATALOG FILTERED EVENT GRID VIEW */
        <div className="space-y-6">
          {/* Header block with count */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white mb-1">Interactive Catalog</h2>
              <p className="text-xs text-slate-500 font-mono">Index lookup filtering all 52 registered local assets</p>
            </div>
            
            <button
              onClick={handleOpenCreateForm}
              className="flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-medium rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white shadow-lg shadow-indigo-500/25 transition-all cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Add Event Asset
            </button>
          </div>

          {/* Search, Filter bar widget with glassmorphism */}
          <div className="p-4 rounded-xl border border-white/5 bg-slate-900/40 backdrop-blur-md grid grid-cols-1 md:grid-cols-4 gap-4">
            
            {/* Search Input */}
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search events, organizers..." 
                className="w-full text-xs font-sans bg-slate-950 border border-white/5 rounded-lg py-2.5 pl-9 pr-4 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
                id="event_search_bar"
              />
            </div>

            {/* Category selection */}
            <div>
              <select 
                value={selectedCategory} 
                onChange={(e) => setSelectedCategory(e.target.value as any)}
                className="w-full text-xs bg-slate-950 border border-white/5 rounded-lg py-2.5 px-3 text-slate-300 focus:outline-none focus:border-indigo-500 transition-colors"
              >
                <option value="All">All Categories</option>
                <option value="Wedding">Wedding</option>
                <option value="Birthday">Birthday</option>
                <option value="Conference">Conference</option>
                <option value="Seminar">Seminar</option>
                <option value="Concert">Concert</option>
                <option value="Social">Social</option>
                <option value="Business">Business</option>
              </select>
            </div>

            {/* Status selection */}
            <div>
              <select 
                value={selectedStatus} 
                onChange={(e) => setSelectedStatus(e.target.value as any)}
                className="w-full text-xs bg-slate-950 border border-white/5 rounded-lg py-2.5 px-3 text-slate-300 focus:outline-none focus:border-indigo-500 transition-colors"
              >
                <option value="All">All Statuses</option>
                <option value="Upcoming">Upcoming</option>
                <option value="Ongoing">Ongoing</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>

            {/* Sort Order */}
            <div>
              <select 
                value={sortOrder} 
                onChange={(e) => setSortOrder(e.target.value as any)}
                className="w-full text-xs bg-slate-950 border border-white/5 rounded-lg py-2.5 px-3 text-slate-300 focus:outline-none focus:border-indigo-500 transition-colors"
              >
                <option value="date-desc">Newest Scheduled</option>
                <option value="date-asc">Upcoming First</option>
                <option value="budget-desc">Highest Budget</option>
              </select>
            </div>

          </div>

          {/* Grid list of Event Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.length > 0 ? (
              filteredEvents.map((ev) => {
                const attendingCount = guests.filter(g => g.eventId === ev.id && g.rsvp === 'Attending').length;
                return (
                  <div 
                    key={ev.id} 
                    id={`event_card_item_${ev.id}`}
                    className="group relative rounded-xl border border-white/5 bg-slate-900/10 backdrop-blur-sm overflow-hidden hover:border-white/10 transition-all duration-300 flex flex-col justify-between"
                  >
                    {/* Header Image banner */}
                    <div className="h-44 overflow-hidden relative">
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80 z-10" />
                      <img 
                        src={ev.image} 
                        alt={ev.title} 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                      />
                      {/* Interactive tag float */}
                      <span className="absolute top-3 left-3 z-25 text-[8px] font-mono tracking-widest uppercase bg-indigo-500/20 text-indigo-300 border border-indigo-500/25 px-2.5 py-1 rounded">
                        {ev.category}
                      </span>
                      <span className={`absolute top-3 right-3 z-25 text-[9px] font-mono px-2 py-0.5 rounded ${
                        ev.status === 'Upcoming' ? 'bg-indigo-500/10 text-indigo-300' :
                        ev.status === 'Ongoing' ? 'bg-emerald-500/10 text-emerald-300 animate-pulse' :
                        ev.status === 'Completed' ? 'bg-slate-500/10 text-slate-300' : 'bg-rose-500/10 text-rose-300'
                      }`}>
                        {ev.status}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="p-4 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <h4 
                          onClick={() => onSelectEvent(ev.id)}
                          className="text-xs sm:text-sm font-bold text-white hover:text-indigo-400 transition-colors cursor-pointer line-clamp-1"
                        >
                          {ev.title}
                        </h4>
                        <p className="text-[10px] sm:text-xs text-slate-400 mt-1.5 line-clamp-2 leading-relaxed">
                          {ev.description}
                        </p>
                      </div>

                      {/* Meta list footer */}
                      <div className="pt-3 border-t border-white/5 font-mono text-[9px] sm:text-[10px] text-slate-400 flex items-center justify-between">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3 text-indigo-400" />
                          {ev.date}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Users className="h-3 w-3 text-emerald-400" />
                          {attendingCount} RSVPs
                        </span>
                        <span>•</span>
                        <span className="text-indigo-300 font-semibold">
                          ${ev.budget.toLocaleString()}
                        </span>
                      </div>
                    </div>

                    {/* Card Actions Overlay strip */}
                    <div className="px-4 py-2.5 border-t border-white/5 bg-slate-950/40 flex items-center justify-between text-xs">
                      <button
                        onClick={() => onSelectEvent(ev.id)}
                        className="text-[10px] text-indigo-400 hover:text-indigo-300 font-mono cursor-pointer"
                      >
                        Drill Down Details →
                      </button>
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => duplicateEvent(ev.id)}
                          className="p-1 text-slate-400 hover:text-white"
                          title="Duplicate clone item"
                        >
                          <Copy className="h-3 w-3" />
                        </button>
                        <button 
                          onClick={() => handleOpenEditForm(ev)}
                          className="p-1 text-slate-400 hover:text-white"
                          title="Modify info"
                        >
                          <Edit className="h-3 w-3" />
                        </button>
                        <button 
                          onClick={() => {
                            if (confirm("Are you sure?")) {
                              deleteEvent(ev.id);
                            }
                          }}
                          className="p-1 text-slate-400 hover:text-rose-400"
                        >
                          <Trash className="h-3 w-3" />
                        </button>
                      </div>
                    </div>

                  </div>
                );
              })
            ) : (
              <div className="col-span-full text-center py-24 border border-white/5 rounded-2xl bg-slate-900/10">
                <FolderOpen className="h-10 w-10 text-slate-600 mx-auto mb-4" />
                <p className="text-sm font-mono text-slate-500">No events matched your search criteria.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 3. POPUP MODAL DIALOGUE FORM (FOR BOTH CREATE AND EDIT FLOWS) */}
      {isOpenCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div className="w-full max-w-lg rounded-2xl border border-white/10 bg-slate-900 p-6 space-y-4 shadow-2xl relative">
            
            <div className="flex items-center justify-between pb-3 border-b border-white/5">
              <h3 className="text-base font-bold text-white">
                {isEditing ? 'Modify Event Properties' : 'Plan New Gathering'}
              </h3>
              <button 
                onClick={() => onSetOpenCreateModal(false)}
                className="text-slate-500 hover:text-white font-bold"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              
              <div className="space-y-1.5">
                <label className="block text-[10px] font-mono uppercase text-slate-400">Event Title</label>
                <input 
                  type="text" 
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="Gala, Black-tie reception, Tech Summit..."
                  className="w-full bg-slate-950 border border-white/10 rounded-lg p-2.5 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-mono uppercase text-slate-400">Category</label>
                  <select 
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value as any)}
                    className="w-full bg-slate-950 border border-white/10 rounded-lg p-2.5 text-slate-300 focus:outline-none focus:border-indigo-500"
                  >
                    <option value="Wedding">Wedding</option>
                    <option value="Birthday">Birthday</option>
                    <option value="Conference">Conference</option>
                    <option value="Seminar">Seminar</option>
                    <option value="Concert">Concert</option>
                    <option value="Social">Social</option>
                    <option value="Business">Business</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-mono uppercase text-slate-400">Organizer Host</label>
                  <input 
                    type="text" 
                    value={formOrganizer}
                    onChange={(e) => setFormOrganizer(e.target.value)}
                    placeholder="Marcus Van, Global Events..."
                    className="w-full bg-slate-950 border border-white/10 rounded-lg p-2.5 text-white focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-mono uppercase text-slate-400">Scheduled Date</label>
                  <input 
                    type="date" 
                    value={formDate}
                    onChange={(e) => setFormDate(e.target.value)}
                    className="w-full bg-slate-950 border border-white/10 rounded-lg p-2.5 text-white"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-mono uppercase text-slate-400">Clock Time</label>
                  <input 
                    type="text" 
                    value={formTime}
                    onChange={(e) => setFormTime(e.target.value)}
                    placeholder="18:00 or Afternoon"
                    className="w-full bg-slate-950 border border-white/10 rounded-lg p-2.5 text-white"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-[10px] font-mono uppercase text-slate-400">Venue Location Address</label>
                <input 
                  type="text" 
                  value={formVenue}
                  onChange={(e) => setFormVenue(e.target.value)}
                  placeholder="Grand Ballroom, Hilton / Waterfront Crystal..."
                  className="w-full bg-slate-950 border border-white/10 rounded-lg p-2.5 text-white focus:outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-mono uppercase text-slate-400">Project Budget</label>
                  <input 
                    type="number" 
                    value={formBudget}
                    onChange={(e) => setFormBudget(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-white/10 rounded-lg p-2.5 text-white font-mono text-center"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-mono uppercase text-slate-400">Guest Cap Limit</label>
                  <input 
                    type="number" 
                    value={formGuestLimit}
                    onChange={(e) => setFormGuestLimit(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-white/10 rounded-lg p-2.5 text-white font-mono text-center"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-[10px] font-mono uppercase text-slate-400">Description Summary</label>
                <textarea 
                  value={formDesc}
                  onChange={(e) => setFormDesc(e.target.value)}
                  placeholder="Elaborate details of dynamic schedules, key notes..."
                  className="w-full h-16 bg-slate-950 border border-white/10 rounded-lg p-2.5 text-slate-300 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-[10px] font-mono uppercase text-slate-400">Banner Asset Image URL</label>
                <input 
                  type="text" 
                  value={formImage}
                  onChange={(e) => setFormImage(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full bg-slate-950 border border-white/10 rounded-lg p-2.5 text-[10px] text-slate-400"
                />
              </div>

              <div className="flex items-center gap-3 justify-end pt-3">
                <button 
                  type="button" 
                  onClick={() => onSetOpenCreateModal(false)}
                  className="px-4 py-2.5 rounded-xl border border-white/10 hover:border-white/20 text-slate-400 cursor-pointer"
                >
                  Dismiss
                </button>
                <button 
                  type="submit" 
                  className="px-6 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-slate-950 font-bold cursor-pointer"
                >
                  {isEditing ? 'Apply Modification' : 'Deploy Event'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};
