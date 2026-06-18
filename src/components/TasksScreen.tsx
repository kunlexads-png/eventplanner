import React, { useState } from 'react';
import { useEvents } from '../context/EventContext';
import { Task, TaskStatus, TaskPriority } from '../types';
import { Search, Plus, Trash, Check, Clock, ShieldCheck, AlertCircle } from 'lucide-react';

export const TasksScreen: React.FC = () => {
  const { events, tasks, addTask, updateTask, deleteTask } = useEvents();

  // Search/Filters
  const [selectedEventId, setSelectedEventId] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<TaskStatus | 'All'>('All');
  const [selectedPriority, setSelectedPriority] = useState<TaskPriority | 'All'>('All');

  // Addition states
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<TaskPriority>('Medium');
  const [status, setStatus] = useState<TaskStatus>('Pending');
  const [deadline, setDeadline] = useState('2026-06-25');
  const [assignedTo, setAssignedTo] = useState('');
  const [targetEventId, setTargetEventId] = useState(events[0]?.id || '');

  const handleRegisterTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !targetEventId) return;
    addTask({
      eventId: targetEventId,
      title,
      status,
      priority,
      deadline: deadline || '2026-06-30',
      assignedTo: assignedTo || 'Coordinating Team'
    });
    setTitle('');
    setAssignedTo('');
  };

  const filteredTasks = tasks.filter((t) => {
    const matchesEvent = selectedEventId === 'All' || t.eventId === selectedEventId;
    const matchesStatus = selectedStatus === 'All' || t.status === selectedStatus;
    const matchesPriority = selectedPriority === 'All' || t.priority === selectedPriority;
    return matchesEvent && matchesStatus && matchesPriority;
  });

  return (
    <div id="tasks_panel_root" className="space-y-6 text-slate-100 animate-fade-in font-sans">
      
      {/* Top filters bar with glassmorphism */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl border border-white/5 bg-slate-900/40 backdrop-blur-md">
        <div>
          <h2 className="text-xl font-bold text-white tracking-tight">Technical Chore & Run checklists</h2>
          <p className="text-xs text-slate-500 font-mono">Milestone checks, priorities, and assigned team leads</p>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <select 
            value={selectedEventId}
            onChange={(e) => setSelectedEventId(e.target.value)}
            className="bg-slate-950 border border-white/10 rounded-lg p-2 text-slate-300"
          >
            <option value="All">All Event Scope</option>
            {events.slice(0, 15).map(e => (
              <option key={e.id} value={e.id}>{e.title}</option>
            ))}
          </select>

          <select 
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value as any)}
            className="bg-slate-950 border border-white/10 rounded-lg p-2 text-slate-300"
          >
            <option value="All">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>

          <select 
            value={selectedPriority}
            onChange={(e) => setSelectedPriority(e.target.value as any)}
            className="bg-slate-950 border border-white/10 rounded-lg p-2 text-slate-300"
          >
            <option value="All">All Priorities</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

        {/* Column 1: Core Schedule Task Form */}
        <div className="p-5 rounded-xl border border-white/5 bg-slate-900/10 backdrop-blur-md space-y-4 h-max">
          <div className="pb-3 border-b border-white/5">
            <h3 className="text-sm font-bold text-white">Create Run Chore</h3>
            <span className="text-[10px] text-slate-500 font-mono">Input technical task requirements</span>
          </div>

          <form onSubmit={handleRegisterTask} className="space-y-3.5 text-xs">
            <div className="space-y-1">
              <label className="block text-[10px] font-mono uppercase text-slate-400">Target Event Group</label>
              <select 
                value={targetEventId}
                onChange={(e) => setTargetEventId(e.target.value)}
                className="w-full bg-slate-950 border border-white/10 rounded-lg p-2 text-slate-200"
                required
              >
                {events.slice(0, 15).map(e => (
                  <option key={e.id} value={e.id}>{e.title}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="block text-[10px] font-mono uppercase text-slate-400">Task Title</label>
              <input 
                type="text" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Check photo lineup cards..."
                className="w-full bg-slate-950 border border-white/10 rounded-lg p-2 text-white"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="block text-[10px] font-mono uppercase text-slate-400">Assigned Team Member</label>
              <input 
                type="text" 
                value={assignedTo}
                onChange={(e) => setAssignedTo(e.target.value)}
                placeholder="E.g., Marcus Van, Sophia Loren"
                className="w-full bg-slate-950 border border-white/10 rounded-lg p-2 text-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="block text-[10px] font-mono uppercase text-slate-400">Severity</label>
                <select 
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as TaskPriority)}
                  className="w-full bg-slate-950 border border-white/10 rounded-lg p-2 text-slate-200"
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="block text-[10px] font-mono uppercase text-slate-400">Status</label>
                <select 
                  value={status}
                  onChange={(e) => setStatus(e.target.value as TaskStatus)}
                  className="w-full bg-slate-950 border border-white/10 rounded-lg p-2 text-slate-200"
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-[10px] font-mono uppercase text-slate-400">Deadline Target</label>
              <input 
                type="date" 
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="w-full bg-slate-950 border border-white/10 rounded-lg p-2 text-white"
              />
            </div>

            <button 
              type="submit"
              className="w-full py-2.5 rounded-lg bg-indigo-500 hover:bg-indigo-600 text-slate-950 font-bold cursor-pointer"
            >
              Add Chore List
            </button>
          </form>
        </div>

        {/* Columns 2, 3, 4: Tasks List */}
        <div className="lg:col-span-3 space-y-3 font-sans text-xs">
          {filteredTasks.length > 0 ? (
            filteredTasks.map((t) => {
              const evMatched = events.find(e => e.id === t.eventId);
              return (
                <div 
                  key={t.id}
                  className="p-4 rounded-xl border border-white/5 bg-slate-900/10 backdrop-blur-sm hover:border-white/10 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3.5 flex-1 select-none">
                    <input 
                      type="checkbox" 
                      checked={t.status === 'Completed'}
                      onChange={() => updateTask({
                        ...t,
                        status: t.status === 'Completed' ? 'Pending' : 'Completed'
                      })}
                      className="h-4 w-4 rounded border-white/10 bg-slate-950 text-indigo-500 focus:ring-0 cursor-pointer"
                    />

                    <div>
                      <span className={`block font-bold truncate max-w-[280px] ${
                        t.status === 'Completed' ? 'line-through text-slate-500' : 'text-slate-200'
                      }`}>
                        {t.title}
                      </span>
                      <div className="flex items-center gap-2 text-[10px] text-slate-500 font-mono mt-0.5">
                        <span className="truncate max-w-[150px]" title={evMatched?.title}>{evMatched?.title}</span>
                        <span>•</span>
                        <span>Lead: {t.assignedTo}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions right items */}
                  <div className="flex items-center justify-between sm:justify-end gap-6 text-right font-mono text-[9px] sm:text-[10px]">
                    
                    <div className="flex items-center gap-4">
                      <span className={`text-[9px] font-mono px-2 py-0.5 rounded ${
                        t.priority === 'High' ? 'bg-rose-500/10 text-rose-300' :
                        t.priority === 'Medium' ? 'bg-amber-500/10 text-amber-300' : 'bg-slate-500/10 text-slate-400'
                      }`}>
                        {t.priority}
                      </span>

                      <span className="text-slate-500 flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        by {t.deadline}
                      </span>

                      <select 
                        value={t.status}
                        onChange={(e) => updateTask({ ...t, status: e.target.value as any })}
                        className={`text-[9px] p-0.5 rounded border bg-slate-950 border-white/5 cursor-pointer font-semibold ${
                          t.status === 'Completed' ? 'text-emerald-400' :
                          t.status === 'In Progress' ? 'text-indigo-400 animate-pulse' : 'text-slate-400'
                        }`}
                      >
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </div>

                    <button 
                      onClick={() => deleteTask(t.id)}
                      className="text-slate-500 hover:text-rose-400 text-xs ml-2"
                    >
                      ×
                    </button>
                  </div>
                </div>
              )
            })
          ) : (
            <div className="py-20 text-center border border-white/5 rounded-xl bg-slate-900/10">
              <ShieldCheck className="h-10 w-10 text-slate-600 mx-auto mb-4 animate-pulse" />
              <p className="text-sm font-mono text-slate-500">Perfect! All checklists are completed.</p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
