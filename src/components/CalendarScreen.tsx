import React, { useState } from 'react';
import { useEvents } from '../context/EventContext';
import { Event, EventCategory } from '../types';
import { Calendar, ChevronLeft, ChevronRight, Clock, MapPin, Tag, Sparkles, MoveRight } from 'lucide-react';

interface CalendarScreenProps {
  onSelectEvent: (eventId: string) => void;
}

export const CalendarScreen: React.FC<CalendarScreenProps> = ({ onSelectEvent }) => {
  const { events, updateEvent, addNotification } = useEvents();
  const [activeSubTab, setActiveSubTab] = useState<'month' | 'week' | 'day'>('month');

  // Base simulation state centered around June 2026
  const [currentYear, setCurrentYear] = useState(2026);
  const [currentMonth, setCurrentMonth] = useState(5); // 0-indexed, so 5 is June
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  // Drag-and-drop scheduler state simulation parameters
  const [selectedEventToReschedule, setSelectedEventToReschedule] = useState<string>('');
  const [dragFeedbackMessage, setDragFeedbackMessage] = useState('');

  // June 2026 stats:
  // Starts on Weekday Monday (1), has 30 days.
  // We can calculate any year/month layout dynamically for absolute correctness!
  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (year: number, month: number) => {
    // 0 = Sunday, 1 = Monday, etc.
    return new Date(year, month, 1).getDay();
  };

  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDayIndex = getFirstDayOfMonth(currentYear, currentMonth);

  // Pad previous month days for completeness
  const prevMonthIndex = currentMonth === 0 ? 11 : currentMonth - 1;
  const prevYear = currentMonth === 0 ? currentYear - 1 : currentYear;
  const daysInPrevMonth = getDaysInMonth(prevYear, prevMonthIndex);

  // Generate grid items
  const gridCells: { dayNumber: number; dateString: string; isCurrentMonth: boolean }[] = [];

  // Pad start
  for (let i = firstDayIndex - 1; i >= 0; i--) {
    const dayNum = daysInPrevMonth - i;
    const mStr = String(prevMonthIndex + 1).padStart(2, '0');
    gridCells.push({
      dayNumber: dayNum,
      dateString: `${prevYear}-${mStr}-${String(dayNum).padStart(2, '0')}`,
      isCurrentMonth: false
    });
  }

  // Current Month days
  for (let i = 1; i <= daysInMonth; i++) {
    const mStr = String(currentMonth + 1).padStart(2, '0');
    gridCells.push({
      dayNumber: i,
      dateString: `${currentYear}-${mStr}-${String(i).padStart(2, '0')}`,
      isCurrentMonth: true
    });
  }

  // Pad end to make multiples of 7
  const totalSlotsNeeded = Math.ceil(gridCells.length / 7) * 7;
  const nextMonthIndex = currentMonth === 11 ? 0 : currentMonth + 1;
  const nextYear = currentMonth === 11 ? currentYear + 1 : currentYear;
  let nextMonthDay = 1;
  while (gridCells.length < totalSlotsNeeded) {
    const mStr = String(nextMonthIndex + 1).padStart(2, '0');
    gridCells.push({
      dayNumber: nextMonthDay,
      dateString: `${nextYear}-${mStr}-${String(nextMonthDay).padStart(2, '0')}`,
      isCurrentMonth: false
    });
    nextMonthDay++;
  }

  // Navigate Months
  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  // Color categorizer for styling badges
  const getCategoryTheme = (cat: EventCategory) => {
    switch (cat) {
      case 'Wedding': return 'bg-rose-500/10 text-rose-300 border-rose-500/20';
      case 'Conference': return 'bg-indigo-500/10 text-indigo-300 border-indigo-500/20';
      case 'Concert': return 'bg-amber-500/10 text-amber-300 border-amber-500/20';
      case 'Birthday': return 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20';
      case 'Business': return 'bg-blue-500/10 text-blue-300 border-blue-500/20';
      case 'Seminar': return 'bg-purple-500/10 text-purple-300 border-purple-500/20';
      default: return 'bg-slate-500/10 text-slate-300 border-slate-500/20';
    }
  };

  // Drag and drop simulator - user clicks a day cell, and if they selected an event to reschedule, it shifts!
  const handleCellClickReschedule = (targetDate: string) => {
    if (!selectedEventToReschedule) {
      // Just list day details
      return;
    }
    const targetEvent = events.find(e => e.id === selectedEventToReschedule);
    if (targetEvent) {
      updateEvent({
        ...targetEvent,
        date: targetDate
      });
      addNotification({
        type: 'reminder',
        message: `📅 RESCHEDULED: Event "${targetEvent.title}" shifted to ${targetDate} via tactile calendar grid.`
      });
      setDragFeedbackMessage(`Moved "${targetEvent.title}" to ${targetDate}!`);
      setSelectedEventToReschedule(''); // clear selection
      setTimeout(() => setDragFeedbackMessage(''), 4000);
    }
  };

  // Filter events scheduled on the active Month View dates
  const getEventsForDate = (dateStr: string) => {
    return events.filter(e => e.date === dateStr);
  };

  // June 15, 2026 week representation (our selected active week log)
  const j15Weeks = gridCells.slice(14, 21);

  return (
    <div id="calendar_panel_root" className="space-y-6 text-slate-100 animate-fade-in">
      
      {/* Dynamic Sub-tab navigation and Month switcher in top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl border border-white/5 bg-slate-900/40 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-indigo-500/10 text-indigo-400">
            <Calendar className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white tracking-tight">Interactive Calendar Scheduler</h2>
            <p className="text-xs text-slate-500 font-mono">Month-to-Day calendar matrix covering June 2026</p>
          </div>
        </div>

        {/* Sub-tab buttons */}
        <div className="flex items-center gap-2 border border-white/5 bg-slate-950/40 p-1 rounded-xl text-xs font-mono">
          <button 
            onClick={() => setActiveSubTab('month')}
            className={`px-3 py-1.5 rounded-lg ${activeSubTab === 'month' ? 'bg-indigo-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'}`}
          >
            Month Plan
          </button>
          <button 
            onClick={() => setActiveSubTab('week')}
            className={`px-3 py-1.5 rounded-lg ${activeSubTab === 'week' ? 'bg-indigo-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'}`}
          >
            Weekly
          </button>
          <button 
            onClick={() => setActiveSubTab('day')}
            className={`px-3 py-1.5 rounded-lg ${activeSubTab === 'day' ? 'bg-indigo-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'}`}
          >
            Itinerary Feed
          </button>
        </div>
      </div>

      {/* DRAG-AND-DROP SCHEDULING SIMULATION BAR */}
      <div className="p-4 rounded-xl border border-indigo-500/10 bg-indigo-500/5 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-xs">
          <span className="p-1 px-2.5 font-mono font-bold uppercase bg-indigo-500/15 rounded text-indigo-300">Tactile Rescheduler</span>
          <p className="text-slate-300">Reschedule any event. Select an event below, then click any grid date.</p>
        </div>
        
        <div className="flex items-center gap-2 w-full md:w-auto">
          <select 
            value={selectedEventToReschedule}
            onChange={(e) => setSelectedEventToReschedule(e.target.value)}
            className="text-xs w-full md:w-56 bg-slate-950 border border-white/10 rounded-lg py-1.5 px-3 text-slate-300"
          >
            <option value="">-- Choose Event to Shift --</option>
            {events.slice(0, 15).map(e => (
              <option key={e.id} value={e.id}>{e.title} ({e.date})</option>
            ))}
          </select>

          {dragFeedbackMessage && (
            <span className="text-[10px] font-semibold text-emerald-400 font-mono animate-pulse whitespace-nowrap bg-emerald-500/10 border border-emerald-500/20 px-2 py-1 rounded">
              {dragFeedbackMessage}
            </span>
          )}
        </div>
      </div>

      {/* MONTH MATRIX VIEW TAB */}
      {activeSubTab === 'month' && (
        <div className="p-4 sm:p-6 rounded-2xl border border-white/5 bg-slate-900/10 backdrop-blur-md space-y-4">
          
          {/* Calendar header with next/prev pagination */}
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold font-sans text-white">
              {monthNames[currentMonth]} {currentYear}
            </h3>
            
            <div className="flex items-center gap-1.5 bg-slate-950/40 p-1 rounded-lg">
              <button 
                onClick={handlePrevMonth}
                className="p-1.5 rounded text-slate-400 hover:text-white hover:bg-white/5"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="text-[10px] font-mono font-bold px-3 text-slate-500 uppercase">
                Month
              </span>
              <button 
                onClick={handleNextMonth}
                className="p-1.5 rounded text-slate-400 hover:text-white hover:bg-white/5"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Gregorian Grid week titles */}
          <div className="grid grid-cols-7 gap-2 text-center text-xs font-mono text-slate-500 font-bold border-b border-white/5 pb-2">
            <span>Sun</span>
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
          </div>

          {/* Grid matrices */}
          <div className="grid grid-cols-7 gap-2">
            {gridCells.map((cell, idx) => {
              const dayEvents = getEventsForDate(cell.dateString);
              const isToday = cell.dateString === '2026-06-15'; // simulation high point

              return (
                <div 
                  key={idx}
                  onClick={() => handleCellClickReschedule(cell.dateString)}
                  className={`min-h-24 p-2 rounded-xl border flex flex-col justify-between transition-all relative ${
                    cell.isCurrentMonth ? 'bg-slate-950/30' : 'bg-slate-950/10'
                  } ${
                    isToday ? 'border-indigo-500/50 bg-indigo-500/5 shadow-inner' : 'border-white/5'
                  } ${
                    selectedEventToReschedule ? 'hover:border-indigo-400/30 hover:bg-indigo-500/5 cursor-pointer' : ''
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-mono ${cell.isCurrentMonth ? 'text-slate-300' : 'text-slate-600'} ${isToday ? 'p-1 bg-indigo-500 rounded text-slate-950 font-bold' : ''}`}>
                      {cell.dayNumber}
                    </span>
                    {isToday && (
                      <span className="text-[8px] font-mono text-indigo-400 font-bold uppercase animate-pulse">
                        Today
                      </span>
                    )}
                  </div>

                  {/* Day Events stack list */}
                  <div className="space-y-1.5 mt-2 flex-1 flex flex-col justify-end">
                    {dayEvents.slice(0, 2).map((ev) => (
                      <div 
                        key={ev.id}
                        onClick={(e) => {
                          e.stopPropagation(); // preserve drag
                          onSelectEvent(ev.id);
                        }}
                        className={`text-[8px] sm:text-[9px] px-1.5 py-1 rounded border truncate text-left cursor-pointer hover:brightness-110 font-sans ${getCategoryTheme(ev.category)}`}
                        title={ev.title}
                      >
                        {ev.title}
                      </div>
                    ))}
                    {dayEvents.length > 2 && (
                      <span className="text-[7px] font-mono text-slate-500 text-left pl-1">
                        + {dayEvents.length - 2} more evs
                      </span>
                    )}
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      )}

      {/* WEEKLY MATRIX TAB */}
      {activeSubTab === 'week' && (
        <div className="p-4 sm:p-6 rounded-2xl border border-white/5 bg-slate-900/10 backdrop-blur-md space-y-4">
          <h3 className="text-sm font-mono text-indigo-400 font-bold uppercase tracking-widest">Selected Week: June 15 - June 21, 2026</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
            {j15Weeks.map((cell, idx) => {
              const dayEvents = getEventsForDate(cell.dateString);
              return (
                <div key={idx} className="p-4 rounded-xl border border-white/5 bg-slate-950/30 space-y-3 min-h-48 flex flex-col justify-between">
                  <div className="border-b border-white/5 pb-1">
                    <span className="text-[10px] text-slate-500 font-mono block">DayNumber {cell.dayNumber}</span>
                    <span className="text-xs font-bold font-sans text-white">{cell.dateString}</span>
                  </div>

                  <div className="space-y-2 flex-1 flex flex-col justify-start">
                    {dayEvents.length > 0 ? (
                      dayEvents.map(e => (
                        <div 
                          key={e.id}
                          onClick={() => onSelectEvent(e.id)}
                          className={`p-2 rounded border text-[9px] font-sans truncate cursor-pointer ${getCategoryTheme(e.category)}`}
                        >
                          {e.title}
                          <span className="block text-[7px] text-slate-400 mt-1">{e.time}</span>
                        </div>
                      ))
                    ) : (
                      <p className="text-[8px] font-mono text-slate-600 italic">No scheduled events.</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* DAILY ITINERARY FEED TAB */}
      {activeSubTab === 'day' && (
        <div className="p-4 sm:p-6 rounded-2xl border border-white/5 bg-slate-900/10 backdrop-blur-md space-y-4">
          <h3 className="text-sm font-mono text-indigo-400 font-bold uppercase tracking-widest">Today's Active Run-Sheet: June 15, 2026</h3>
          
          <div className="space-y-3">
            {getEventsForDate('2026-06-15').length > 0 ? (
              getEventsForDate('2026-06-15').map((e) => (
                <div 
                  key={e.id}
                  onClick={() => onSelectEvent(e.id)}
                  className="p-4 rounded-xl border border-white/5 bg-slate-950/40 hover:border-white/10 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg overflow-hidden border border-white/10">
                      <img src={e.image} alt={e.title} referrerPolicy="no-referrer" className="h-full w-full object-cover" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white hover:text-indigo-400 transition-colors">{e.title}</h4>
                      <div className="flex items-center gap-2 text-[10px] text-slate-500 font-mono mt-0.5">
                        <span className="flex items-center gap-1">
                          <Clock className="h-2.5 w-2.5" />
                          {e.time}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-2.5 w-2.5" />
                          {e.venue}
                        </span>
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono font-bold bg-indigo-500/10 text-indigo-300 px-3 py-1 rounded-full border border-indigo-500/20 max-w-max">
                    {e.category}
                  </span>
                </div>
              ))
            ) : (
              <div className="py-12 border border-dashed border-white/5 rounded-xl bg-slate-950/20 text-center text-slate-500 font-mono text-xs">
                No major client runs scheduled today, June 15. Check Monthly plan calendars.
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
