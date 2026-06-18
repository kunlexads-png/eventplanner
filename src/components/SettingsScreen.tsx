import React, { useState } from 'react';
import { useEvents } from '../context/EventContext';
import { Settings, Shield, User, RefreshCw, Layers, CheckCircle } from 'lucide-react';

export const SettingsScreen: React.FC = () => {
  const { flushDatabaseToMockInitialValues } = useEvents();
  const [agencyName, setAgencyName] = useState('Cosmic Slate Planner Ltd.');
  const [licenseType, setLicenseType] = useState('Enterprise SaaS Premium');
  const [orgEmail, setOrgEmail] = useState('coordinator@cosmicslate.com');
  const [saveConfirmation, setSaveConfirmation] = useState('');

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setSaveConfirmation('Global configuration metrics consolidated successfully!');
    setTimeout(() => setSaveConfirmation(''), 4000);
  };

  const handleResetConfirm = () => {
    if (confirm("Are you sure you want to completely flush the local database storage? This will delete any manual items you added and restore the pristine 52-event mock dataset, resetting all indexes.")) {
      flushDatabaseToMockInitialValues();
      alert("Local Workspace flushed and seed templates seeded successfully! Refreshing view assets.");
      window.location.reload();
    }
  };

  return (
    <div id="settings_panel_root" className="space-y-6 text-slate-100 animate-fade-in font-sans">
      
      {/* Header bar */}
      <div className="p-5 rounded-2xl border border-white/5 bg-slate-900/40 backdrop-blur-md flex items-center gap-3">
        <div className="p-2.5 rounded-lg bg-indigo-500/10 text-indigo-400">
          <Settings className="h-6 w-6" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-white tracking-tight">Coordination Workspace Settings</h2>
          <p className="text-xs text-slate-500 font-mono">Profile controls, enterprise subscription limits, and data persistence flushes</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Box 1: Profile info */}
        <div className="p-5 rounded-xl border border-white/5 bg-slate-900/10 backdrop-blur-md space-y-4">
          <div className="pb-3 border-b border-white/5">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <User className="h-4 w-4 text-indigo-400" />
              Agency Profile Meta
            </h3>
            <p className="text-[10px] text-slate-500">Coordinate host branding across guest invitation stamps</p>
          </div>

          <form onSubmit={handleSaveSettings} className="space-y-3.5 text-xs">
            <div className="space-y-1">
              <label className="block text-[10px] font-mono uppercase text-slate-400">Agency Name</label>
              <input 
                type="text" 
                value={agencyName}
                onChange={(e) => setAgencyName(e.target.value)}
                className="w-full bg-slate-950 border border-white/10 rounded-lg p-2.5 text-white font-sans"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-[10px] font-mono uppercase text-slate-400">Primary Contact Email</label>
              <input 
                type="email" 
                value={orgEmail}
                onChange={(e) => setOrgEmail(e.target.value)}
                className="w-full bg-slate-950 border border-white/10 rounded-lg p-2.5 text-white font-mono"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-[10px] font-mono uppercase text-slate-400">License Bracket</label>
              <input 
                type="text" 
                value={licenseType}
                disabled
                className="w-full bg-slate-950/40 border border-white/5 rounded-lg p-2.5 text-slate-500 cursor-not-allowed font-sans"
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              {saveConfirmation && (
                <span className="text-[10px] text-emerald-400 font-semibold font-mono animate-pulse">{saveConfirmation}</span>
              )}
              <button 
                type="submit"
                className="ml-auto px-5 py-2 rounded-lg bg-indigo-500 hover:bg-indigo-600 text-slate-950 font-bold cursor-pointer"
              >
                Assemble Profile
              </button>
            </div>
          </form>
        </div>

        {/* Box 2: Data diagnostic flushes */}
        <div className="p-5 rounded-xl border border-white/5 bg-slate-900/10 backdrop-blur-md flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="pb-3 border-b border-white/5">
              <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                <Shield className="h-4 w-4 text-purple-400" />
                Administrative Diagnostics
              </h3>
              <p className="text-[10px] text-slate-500">Security gates and factory dataset flushes</p>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Our 52 event presets, 100+ simulated attendees, 20+ vendors roster, ticketing parameters and gallery elements reside securely under your browser's persistent <strong>LocalStorage</strong>.
            </p>

            <div className="p-3 bg-rose-500/5 border border-rose-500/20 rounded-xl space-y-1.5 text-xs text-rose-300">
              <p className="font-semibold text-rose-400">Emergency Workspace Recovery</p>
              <p className="text-[10px] text-rose-500/90 leading-relaxed font-sans">
                Accidentally deleted core events or messed up budget allocation thresholds? The flush below immediately formats your client storage back to standard presets.
              </p>
            </div>
          </div>

          <button 
            onClick={handleResetConfirm}
            className="w-full py-2.5 rounded-lg bg-rose-950/40 hover:bg-rose-900/60 border border-rose-500/25 text-rose-300 font-bold text-xs flex items-center justify-center gap-2 cursor-pointer"
          >
            <RefreshCw className="h-3.5 w-3.5 animate-spin" />
            Flusher: Restore 50+ Mock Presets
          </button>
        </div>

      </div>

    </div>
  );
};
