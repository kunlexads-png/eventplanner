import React, { useState } from 'react';
import { useEvents } from '../context/EventContext';
import { Sparkles, Send, Bot, User, Trash, Compass, FileText } from 'lucide-react';

interface ChatMessage {
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
}

export const AIScreen: React.FC = () => {
  const { events } = useEvents();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: 'ai',
      text: "Hello coordinator! I'm your Google Gemini-powered Event Planning Consultant. Ask me to formulate schedules, write catering outlines, draft invitation newsletters, or audit your ongoing budgets.",
      timestamp: '09:00'
    }
  ]);
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);

  // Suggested Prompts
  const suggestions = [
    {
      label: "Wedding Theme",
      text: "I need 5 unique elegant decorative theme suggestions for a high-end luxury Summer Wedding event with color palettes."
    },
    {
      label: "Conference Agenda",
      text: "Formulate a detailed 1-day hour-by-hour agenda timeline schedule for a corporate Technology and AI Summit conference."
    },
    {
      label: "Catering Budget",
      text: "Propose a structured catering expense menu allocation list for 150 VIP guests on a total budget of $12,000."
    },
    {
      label: "Write Invitation",
      text: "Draft an engaging and prestigious email invitation copy for a corporate Gala & Awards banquet gala."
    }
  ];

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    // Add user message to stack
    const updatedMessages = [...messages, {
      sender: 'user' as const,
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }];
    setMessages(updatedMessages);
    setPrompt('');
    setLoading(true);

    try {
      const response = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: textToSend })
      });

      if (!response.ok) {
        throw new Error('Server connection issue');
      }

      const data = await response.json();
      
      setMessages([...updatedMessages, {
        sender: 'ai',
        text: data.suggestion || "I had trouble generating that recommendation. Please retry or verify your GEMINI_API_KEY.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } catch {
      setMessages([...updatedMessages, {
        sender: 'ai',
        text: "System offline. This response is compiled server-side but the local client connection was interrupted. Check your active console servers.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="ai_advisor_root" className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-slate-100 animate-fade-in font-sans h-[600px]">
      
      {/* Left column: suggestions and controls */}
      <div className="lg:col-span-1 p-5 rounded-2xl border border-white/5 bg-slate-900/10 backdrop-blur-md flex flex-col justify-between h-full space-y-4">
        <div className="space-y-4">
          <div className="pb-3 border-b border-white/5 flex items-center gap-2">
            <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
              <Sparkles className="h-4.5 w-4.5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">AI Planning Consultant</h3>
              <p className="text-[10px] text-slate-500 font-mono">Bound server-side to deep learning nodes</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-1.5 text-xs text-slate-300">
              <Compass className="h-4 w-4 text-indigo-400" />
              <span>Click Suggested Prompts:</span>
            </div>
            
            <div className="grid grid-cols-1 gap-2.5">
              {suggestions.map((s, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(s.text)}
                  className="p-3 text-left rounded-xl border border-white/5 bg-slate-950/40 hover:border-white/10 text-xs hover:bg-slate-950/60 transition-all cursor-pointer whitespace-normal group"
                  disabled={loading}
                >
                  <span className="font-bold text-slate-200 block group-hover:text-indigo-400 transition-colors mb-1">{s.label}</span>
                  <span className="text-[10px] text-slate-500 leading-relaxed block line-clamp-2">{s.text}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-white/5 text-[10px] text-slate-500 font-mono space-y-2">
          <p>Features standard LLM recommendation grids forWedding schedules, Catering allocation metrics, and VIP invitation drafts.</p>
          <button 
            onClick={() => setMessages([{ sender: 'ai', text: "Chat history cleared successfully.", timestamp: 'Now' }])}
            className="w-full text-center py-1.5 rounded bg-white/5 hover:bg-white/10 text-slate-400 transition-colors cursor-pointer"
          >
            Clear History Logs
          </button>
        </div>
      </div>

      {/* Right Column (2 cols): Interactive chat screen */}
      <div className="lg:col-span-2 rounded-2xl border border-white/5 bg-slate-900/10 backdrop-blur-md flex flex-col justify-between h-full overflow-hidden">
        
        {/* Messages list */}
        <div className="p-6 flex-1 overflow-y-auto space-y-4 max-h-[480px]">
          {messages.map((m, idx) => (
            <div 
              key={idx}
              className={`flex gap-3.5 max-w-[85%] ${m.sender === 'user' ? 'ml-auto flex-row-reverse text-right' : 'mr-auto text-left'}`}
            >
              <div className={`h-8 w-8 rounded-full flex items-center justify-center p-2 border ${
                m.sender === 'user' ? 'bg-indigo-500/15 text-indigo-300 border-indigo-500/25' : 'bg-slate-950 text-indigo-400 border-white/5'
              }`}>
                {m.sender === 'user' ? <User className="h-4.5 w-4.5" /> : <Bot className="h-4.5 w-4.5" />}
              </div>

              <div className={`p-4 rounded-xl text-xs sm:text-xs leading-relaxed space-y-1 font-sans ${
                m.sender === 'user' ? 'bg-indigo-500/10 text-indigo-200 border border-indigo-500/15' : 'bg-slate-950/60 text-slate-300 border border-white/5'
              }`}>
                <p className="whitespace-pre-line font-normal">{m.text}</p>
                <span className="block text-[8px] font-mono text-slate-500 mt-2">{m.timestamp}</span>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex gap-3 max-w-[80%] mr-auto text-left animate-pulse">
              <div className="h-8 w-8 rounded-full bg-slate-950 flex items-center justify-center border border-white/5 text-indigo-400">
                <Bot className="h-4.5 w-4.5" />
              </div>
              <div className="p-4 rounded-xl bg-slate-950/60 text-indigo-400 border border-white/5 text-xs font-mono">
                System formulation nodes parsing query parameters...
              </div>
            </div>
          )}
        </div>

        {/* Messaging prompt bar */}
        <div className="p-4 border-t border-white/5 bg-slate-950/50">
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(prompt);
            }} 
            className="relative"
          >
            <input 
              type="text" 
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Ask anything (e.g., recommend music themes)..."
              className="w-full text-xs font-sans bg-slate-900 border border-white/10 rounded-xl py-3 pl-4 pr-12 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-400"
              id="ai_chat_prompt_input"
              disabled={loading}
              required
            />
            <button 
              type="submit"
              disabled={!prompt.trim() || loading}
              className="absolute right-2 top-2 p-2 rounded-lg bg-indigo-500 hover:bg-indigo-600 font-bold text-slate-950 disabled:opacity-45 cursor-pointer max-w-max transition-colors"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>

      </div>

    </div>
  );
};
