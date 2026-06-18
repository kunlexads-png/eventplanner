import React, { useState } from 'react';
import { useEvents } from '../context/EventContext';
import { ExpenseCategory } from '../types';
import { DollarSign, Plus, Trash, AlertCircle, ShoppingBag, PieChart, Info } from 'lucide-react';

export const BudgetScreen: React.FC = () => {
  const { events, expenses, addExpense, deleteExpense } = useEvents();

  // Selected event focus state for budget tracking (default to first highlight Wedding)
  const [activeEventId, setActiveEventId] = useState<string>(events[0]?.id || '');

  // Form input additions
  const [expenseName, setExpenseName] = useState('');
  const [expenseAmount, setExpenseAmount] = useState<number>(350);
  const [expenseCategory, setExpenseCategory] = useState<ExpenseCategory>('Catering');

  // Currently focused event details
  const targetEvent = events.find(e => e.id === activeEventId);
  const eventPlannedBudget = targetEvent ? targetEvent.budget : 0;

  // Filter expenses matching active event
  const activeExpenses = expenses.filter(ex => ex.eventId === activeEventId);
  const totalSpent = activeExpenses.reduce((sum, item) => sum + item.amount, 0);
  const overdrawPercent = eventPlannedBudget > 0 ? (totalSpent / eventPlannedBudget) * 100 : 0;
  const remainingBudget = eventPlannedBudget - totalSpent;

  // Group Category spend vectors
  const categories: ExpenseCategory[] = ['Venue', 'Catering', 'Decorations', 'Marketing', 'Entertainment', 'Miscellaneous'];
  const categorySpend: Record<ExpenseCategory, number> = {
    Venue: 0,
    Catering: 0,
    Decorations: 0,
    Marketing: 0,
    Entertainment: 0,
    Miscellaneous: 0
  };

  activeExpenses.forEach((ex) => {
    if (categories.includes(ex.category)) {
      categorySpend[ex.category] += ex.amount;
    } else {
      categorySpend.Miscellaneous += ex.amount;
    }
  });

  const handlePostExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!expenseName || !activeEventId) return;
    addExpense({
      eventId: activeEventId,
      name: expenseName,
      amount: Number(expenseAmount),
      category: expenseCategory
    });
    setExpenseName('');
  };

  // Color mappings
  const getCategoryColor = (cat: ExpenseCategory) => {
    switch (cat) {
      case 'Venue': return 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20';
      case 'Catering': return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
      case 'Decorations': return 'text-purple-400 bg-purple-500/10 border-purple-500/20';
      case 'Marketing': return 'text-pink-400 bg-pink-500/10 border-pink-500/20';
      case 'Entertainment': return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
      default: return 'text-slate-400 bg-slate-500/10 border-slate-500/20';
    }
  };

  const getBarColor = (cat: ExpenseCategory) => {
    switch (cat) {
      case 'Venue': return 'bg-indigo-500';
      case 'Catering': return 'bg-emerald-500';
      case 'Decorations': return 'bg-purple-500';
      case 'Marketing': return 'bg-pink-500';
      case 'Entertainment': return 'bg-amber-500';
      default: return 'bg-slate-500';
    }
  };

  return (
    <div id="budget_tracker_root" className="space-y-6 text-slate-100 animate-fade-in font-sans">
      
      {/* Event Select Dropdown bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl border border-white/5 bg-slate-900/40 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-purple-500/10 text-purple-400">
            <PieChart className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white tracking-tight">Financial Budget tracker</h2>
            <p className="text-xs text-slate-500 font-mono">Invoice ledgering, warning gates, and metric distribution charts</p>
          </div>
        </div>

        <div>
          <select 
            value={activeEventId}
            onChange={(e) => setActiveEventId(e.target.value)}
            className="text-xs max-w-sm bg-slate-950 border border-white/10 rounded-lg p-2.5 text-slate-200"
            id="budget_event_selector"
          >
            {events.slice(0, 20).map((e) => (
              <option key={e.id} value={e.id}>{e.title}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Target event overview matrices */}
      {targetEvent ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* KPI Block 1: Planned Budget */}
            <div className="p-5 rounded-xl border border-white/5 bg-slate-900/20 backdrop-blur-sm flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-mono tracking-widest text-slate-400 block mb-1">Target Total Planned</span>
                <span className="text-2xl font-bold font-mono text-white">${eventPlannedBudget.toLocaleString()}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400">
                <DollarSign className="h-5 w-5" />
              </div>
            </div>

            {/* KPI Block 2: Spent to Date */}
            <div className="p-5 rounded-xl border border-white/5 bg-slate-900/20 backdrop-blur-sm flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-mono tracking-widest text-slate-400 block mb-1">Spent to Date</span>
                <span className="text-2xl font-bold font-mono text-white">${totalSpent.toLocaleString()}</span>
              </div>
              <div className={`p-2.5 rounded-xl ${overdrawPercent > 95 ? 'bg-rose-500/15 text-rose-400 animate-pulse' : 'bg-purple-500/10 text-purple-400'}`}>
                <ShoppingBag className="h-5 w-5" />
              </div>
            </div>

            {/* KPI Block 3: Remaining Allowance */}
            <div className="p-5 rounded-xl border border-white/5 bg-slate-900/20 backdrop-blur-sm flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-mono tracking-widest text-slate-400 block mb-1">Remaining Allowance</span>
                <span className={`text-2xl font-bold font-mono ${remainingBudget < 0 ? 'text-rose-400' : 'text-emerald-400'}`}>
                  ${remainingBudget.toLocaleString()}
                </span>
              </div>
              <div className={`p-2.5 rounded-xl ${remainingBudget < 0 ? 'bg-rose-500/10 text-rose-400' : 'bg-emerald-500/10 text-emerald-400'}`}>
                <AlertCircle className="h-5 w-5" />
              </div>
            </div>

          </div>

          {/* Trigger Alert gate block if overdraw limit met */}
          {remainingBudget < 0 && (
            <div className="p-4 rounded-xl border border-rose-500/20 bg-rose-500/5 flex items-center gap-3 text-xs text-rose-300">
              <AlertCircle className="h-5 w-5 text-rose-400 flex-shrink-0 animate-bounce" />
              <p className="font-sans">
                <strong>Attention Coordinator:</strong> Total logged item charges for this event exceed target limits by <strong>${Math.abs(remainingBudget).toLocaleString()}</strong> ({overdrawPercent.toFixed(1)}% spent). Review decorative orders or bar counts.
              </p>
            </div>
          )}

          {/* Core breakdown row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Visual Segment layout chart (Handcrafted SVG circle meter & progress bars) */}
            <div className="p-6 rounded-2xl border border-white/5 bg-slate-900/10 backdrop-blur-md space-y-6">
              <div>
                <h3 className="text-sm font-bold text-white tracking-tight">Category Spend Breakdown</h3>
                <p className="text-xs text-slate-500 font-mono">Invoice ledger percent distribution matching focused event</p>
              </div>

              {/* Stacked Percentage visual elements */}
              <div className="space-y-4">
                {categories.map((cat) => {
                  const amt = categorySpend[cat];
                  const rawPct = totalSpent > 0 ? (amt / totalSpent) * 100 : 0;
                  const pctWidth = Math.min(rawPct, 100);

                  return (
                    <div key={cat} className="space-y-1">
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="text-slate-400">{cat}</span>
                        <div className="flex gap-2">
                          <span className="text-slate-500">({rawPct.toFixed(0)}%)</span>
                          <span className="text-white font-bold">${amt.toLocaleString()}</span>
                        </div>
                      </div>
                      <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden border border-white/5">
                        <div className={`h-full rounded-full transition-all duration-500 ${getBarColor(cat)}`} style={{ width: `${pctWidth}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Custom Log Invoice Form & Scrollable table registry */}
            <div className="p-6 rounded-2xl border border-white/5 bg-slate-900/10 backdrop-blur-md space-y-6">
              <div className="pb-3 border-b border-white/5 flex items-center justify-between">
                <h3 className="text-sm font-bold text-white font-sans">Active Ledger List ({activeExpenses.length} items)</h3>
                <span className="text-[9px] font-mono bg-purple-500/15 text-purple-300 px-2 py-0.5 rounded border border-purple-500/25">
                  Secure Logging
                </span>
              </div>

              {/* Form addition element */}
              <form onSubmit={handlePostExpense} className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3 bg-slate-950/40 rounded-xl">
                <div className="sm:col-span-2">
                  <input 
                    type="text" 
                    value={expenseName}
                    onChange={(e) => setExpenseName(e.target.value)}
                    placeholder="E.g., Grand lobby flowers, DJ deposit..."
                    className="w-full text-xs bg-slate-900 border border-white/10 rounded-lg p-2 text-white"
                    required
                  />
                </div>
                <div>
                  <input 
                    type="number" 
                    value={expenseAmount}
                    onChange={(e) => setExpenseAmount(Number(e.target.value))}
                    className="w-full text-xs bg-slate-900 border border-white/10 rounded-lg p-2 text-white font-mono text-center"
                    required
                  />
                </div>
                <div className="sm:col-span-2">
                  <select 
                    value={expenseCategory}
                    onChange={(e) => setExpenseCategory(e.target.value as any)}
                    className="w-full text-xs bg-slate-900 border border-white/10 rounded-lg p-2 text-slate-300"
                  >
                    <option value="Venue">Venue</option>
                    <option value="Catering">Catering</option>
                    <option value="Decorations">Decorations</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Entertainment">Entertainment</option>
                    <option value="Miscellaneous">Miscellaneous</option>
                  </select>
                </div>
                <div>
                  <button 
                    type="submit"
                    className="w-full py-2 rounded-lg bg-purple-500 text-slate-950 font-bold text-xs flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Plus className="h-3 w-3" />
                    Log Invoice
                  </button>
                </div>
              </form>

              {/* Scroll list */}
              <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                {activeExpenses.length > 0 ? (
                  activeExpenses.map((exp) => (
                    <div key={exp.id} className="flex items-center justify-between text-xs p-2 rounded bg-slate-950/25 border border-white/5 hover:border-white/10 transition-colors">
                      <div>
                        <span className="font-semibold block text-slate-200">{exp.name}</span>
                        <span className="text-[9px] font-mono text-purple-400 block">{exp.category}</span>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-white font-bold">${exp.amount.toLocaleString()}</span>
                        <button 
                          onClick={() => deleteExpense(exp.id)}
                          className="p-1 text-slate-500 hover:text-rose-400 transition-colors"
                        >
                          ×
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-10 text-slate-500 italic font-mono text-xs">
                    No expense line items billed on checkout registers.
                  </div>
                )}
              </div>
            </div>

          </div>
        </>
      ) : (
        <div className="py-24 text-center border border-white/5 rounded-2xl bg-slate-900/10">
          <Info className="h-10 w-10 text-slate-600 mx-auto mb-4" />
          <p className="text-sm font-mono text-slate-500">Configure event catalog indices before budget analysis.</p>
        </div>
      )}

    </div>
  );
};
