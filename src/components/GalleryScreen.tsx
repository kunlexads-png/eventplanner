import React, { useState } from 'react';
import { useEvents } from '../context/EventContext';
import { Image, Upload, Trash, Info, Sparkles, FolderDown } from 'lucide-react';

export const GalleryScreen: React.FC = () => {
  const { events, gallery, addGalleryItem, deleteGalleryItem } = useEvents();

  // Selected scope
  const [selectedEventId, setSelectedEventId] = useState<string>(events[0]?.id || '');

  // Form input custom url
  const [customTitle, setCustomTitle] = useState('');
  const [customUrl, setCustomUrl] = useState('https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=600&q=80');

  // Drag and drop state
  const [isDraggingOver, setIsDraggingOver] = useState(false);

  const filteredPhotos = gallery.filter((item) => item.eventId === selectedEventId);

  const handlePostImage = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!selectedEventId || !customUrl) return;
    addGalleryItem({
      eventId: selectedEventId,
      url: customUrl,
      type: 'image',
      title: customTitle || 'Uploaded Snap'
    });
    setCustomTitle('');
    // reset url to a fresh random unsplash
    const randoms = [
      'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1511578314322-3790c7474d15?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=600&q=80'
    ];
    setCustomUrl(randoms[Math.floor(Math.random() * randoms.length)]);
  };

  // Drag and drop handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingOver(true);
  };

  const handleDragLeave = () => {
    setIsDraggingOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingOver(false);
    // Simulate drop success
    addGalleryItem({
      eventId: selectedEventId,
      url: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=600&q=80',
      type: 'image',
      title: 'Dropped Snap'
    });
    alert("Simulated file drop received successfully! Added high-resolution capture card to Event Album.");
  };

  return (
    <div id="gallery_panel_root" className="space-y-6 text-slate-100 animate-fade-in font-sans">
      
      {/* Event selection header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl border border-white/5 bg-slate-900/40 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-pink-500/10 text-pink-400">
            <Image className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white tracking-tight">Post-Event Media Gallery</h2>
            <p className="text-xs text-slate-500 font-mono">Mock digital assets, albums, and drag-and-drop drop-zones</p>
          </div>
        </div>

        <div>
          <select 
            value={selectedEventId}
            onChange={(e) => setSelectedEventId(e.target.value)}
            className="text-xs max-w-sm bg-slate-950 border border-white/10 rounded-lg p-2.5 text-slate-200"
            id="gallery_event_selector"
          >
            {events.slice(0, 15).map((e) => (
              <option key={e.id} value={e.id}>{e.title}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 font-sans">

        {/* Column 1: Upload Form with Drag and Drop area */}
        <div className="space-y-4">
          <div className="p-5 rounded-xl border border-white/5 bg-slate-900/10 backdrop-blur-md space-y-4">
            <div className="pb-3 border-b border-white/5">
              <h3 className="text-sm font-bold text-white">Upload Media Assets</h3>
              <p className="text-[10px] text-slate-500">Insert custom photos or video streams</p>
            </div>

            <form onSubmit={handlePostImage} className="space-y-3.5 text-xs">
              <div className="space-y-1">
                <label className="block text-[10px] font-mono uppercase text-slate-400">Media Title</label>
                <input 
                  type="text" 
                  value={customTitle}
                  onChange={(e) => setCustomTitle(e.target.value)}
                  placeholder="Gala sunset vows..."
                  className="w-full bg-slate-950 border border-white/10 rounded-lg p-2.5 text-white"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="block text-[10px] font-mono uppercase text-slate-400">Image Asset URL</label>
                <input 
                  type="text" 
                  value={customUrl}
                  onChange={(e) => setCustomUrl(e.target.value)}
                  className="w-full bg-slate-950 border border-white/10 rounded-lg p-2.5 text-[10px] text-slate-400"
                  required
                />
              </div>

              <button 
                type="submit"
                className="w-full py-2 rounded-lg bg-pink-500 text-slate-950 font-bold text-xs"
              >
                Simulate Web Image Link Post
              </button>
            </form>
          </div>

          {/* Interactive Drag and Drop Mock Component */}
          <div 
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`p-8 rounded-xl border border-dashed text-center flex flex-col items-center justify-center space-y-3 cursor-pointer transition-all ${
              isDraggingOver 
                ? 'border-indigo-500 bg-indigo-505 bg-indigo-500/10 text-indigo-300 scale-95' 
                : 'border-white/10 bg-slate-950/20 text-slate-400 hover:border-white/20 hover:bg-slate-950/40'
            }`}
          >
            <Upload className="h-8 w-8 text-slate-500" />
            <div>
              <p className="text-xs font-semibold">Drag & drop asset photos here</p>
              <p className="text-[10px] text-slate-500 mt-1">Accepts standard PNG, JPG up to 10MB</p>
            </div>
            <span className="text-[9px] font-mono bg-white/5 border border-white/5 px-2 py-0.5 rounded text-slate-500">
              Or Click manual select file system
            </span>
          </div>
        </div>

        {/* Columns 2 & 3: Gallery photo list grids */}
        <div className="lg:col-span-2 p-5 rounded-2xl border border-white/5 bg-slate-900/10 backdrop-blur-md space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-white/5">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-400 font-sans">Album Album Registry ({filteredPhotos.length} items)</h3>
            <span className="text-[10px] font-mono text-slate-500">Event focus catalog</span>
          </div>

          {filteredPhotos.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {filteredPhotos.map((item) => (
                <div key={item.id} className="relative group rounded-xl border border-white/5 bg-slate-950/40 overflow-hidden h-36">
                  {/* Thumbnail */}
                  <img src={item.url} alt={item.title} referrerPolicy="no-referrer" className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-350" />
                  
                  {/* Hover dark info bar overlay */}
                  <div className="absolute inset-0 bg-slate-950/80 p-3 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between text-xs">
                    <div>
                      <p className="font-semibold text-white leading-tight">{item.title}</p>
                      <span className="text-[8px] font-mono text-indigo-400 mt-1 block">Type: {item.type}</span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-[8px] font-mono text-slate-500">Verify: OK</span>
                      <button 
                        onClick={() => deleteGalleryItem(item.id)}
                        className="text-slate-500 hover:text-rose-400 py-1"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-24 text-center border border-white/5 bg-slate-950/15 rounded-xl">
              <Upload className="h-10 w-10 text-slate-600 mx-auto mb-4" />
              <p className="text-sm font-mono text-slate-500">No media posted in this album register yet.</p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
