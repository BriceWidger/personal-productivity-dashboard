"use client";

import { useState } from "react";

interface CodingSession {
  id: string;
  date: string;
  duration: string;
  notes: string;
}

function createDemoSessions(): CodingSession[] {
  return [
    { id: "1", date: new Date().toLocaleDateString(), duration: "45", notes: "Built dashboard widgets" },
    { id: "2", date: new Date(Date.now() - 86400000).toLocaleDateString(), duration: "120", notes: "Refined responsive layout" },
    { id: "3", date: new Date(Date.now() - 2 * 86400000).toLocaleDateString(), duration: "90", notes: "Improved local state persistence" },
    { id: "4", date: new Date(Date.now() - 3 * 86400000).toLocaleDateString(), duration: "60", notes: "Polished tracker interactions" },
    { id: "5", date: new Date(Date.now() - 4 * 86400000).toLocaleDateString(), duration: "75", notes: "Cleaned project structure" },
  ];
}

export default function CodingSessionTracker() {
  const [sessions, setSessions] = useState<CodingSession[]>(() => {
    const stored = localStorage.getItem("coding-sessions");
    if (stored) return JSON.parse(stored);

    const demoSessions = createDemoSessions();
    localStorage.setItem("coding-sessions", JSON.stringify(demoSessions));
    return demoSessions;
  });
  const [duration, setDuration] = useState("");
  const [notes, setNotes] = useState("");

  function handleAddSession(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const normalizedDuration = String(Math.max(Number(duration) || 0, 1));
    const normalizedNotes = notes.trim();

    const newSession: CodingSession = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString(),
      duration: normalizedDuration,
      notes: normalizedNotes,
    };
    
    const updated = [newSession, ...sessions];
    setSessions(updated);
    localStorage.setItem("coding-sessions", JSON.stringify(updated));
    setDuration("");
    setNotes("");
  }

  function handleDelete(id: string) {
    const updated = sessions.filter((s) => s.id !== id);
    setSessions(updated);
    localStorage.setItem("coding-sessions", JSON.stringify(updated));
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 text-white h-full flex flex-col">
      <div className="flex items-center gap-2 sm:gap-3 mb-6 sm:mb-8">
        <span className="text-2xl sm:text-3xl">⏱️</span>
        <h2 className="text-xl sm:text-2xl font-bold">Coding Sessions</h2>
      </div>
      
      <form onSubmit={handleAddSession} className="mb-6 sm:mb-8 space-y-3 sm:space-y-4">
        <div>
          <label className="block text-xs sm:text-sm font-semibold text-slate-200 mb-2">Duration (minutes)</label>
          <input
            type="number"
            value={duration}
            onChange={e => setDuration(e.target.value)}
            className="w-full bg-white/10 border border-white/20 rounded-lg px-3 sm:px-4 py-2 sm:py-2.5 text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors text-sm"
            placeholder="e.g., 60"
            required
            min="1"
          />
        </div>
        <div>
          <label className="block text-xs sm:text-sm font-semibold text-slate-200 mb-2">Notes (optional)</label>
          <textarea
            value={notes}
            onChange={e => setNotes(e.target.value)}
            className="w-full bg-white/10 border border-white/20 rounded-lg px-3 sm:px-4 py-2 sm:py-2.5 text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors resize-none text-sm"
            placeholder="What did you work on?"
            rows={2}
          />
        </div>
        <button type="submit" className="w-full bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white font-semibold py-2.5 sm:py-3 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl text-sm sm:text-base">
          ✨ Log Session
        </button>
      </form>
      
      <div className="flex-1 overflow-y-auto">
        <h3 className="text-xs sm:text-sm font-bold text-slate-300 uppercase tracking-wider mb-4">Recent Sessions</h3>
        {sessions.length === 0 ? (
          <div className="text-center py-8 sm:py-12">
            <p className="text-slate-400 text-xs sm:text-sm">No sessions logged yet. Start tracking your work!</p>
          </div>
        ) : (
          <ul className="space-y-2 sm:space-y-3">
            {sessions.map((s) => (
              <li key={s.id} className="group bg-white/5 border border-white/10 rounded-lg p-3 sm:p-4 hover:bg-white/10 transition-colors flex justify-between items-start gap-3">
                <div>
                  <div className="text-xs text-slate-400 font-medium">{s.date}</div>
                  <div className="text-base sm:text-lg font-bold text-indigo-400 mt-1">{s.duration} min</div>
                  {s.notes && <div className="text-xs sm:text-sm text-slate-300 mt-2">{s.notes}</div>}
                </div>
                <button
                  onClick={() => handleDelete(s.id)}
                  className="flex-shrink-0 opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-300 transition-all duration-200 font-bold text-lg"
                  aria-label="Delete session"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
