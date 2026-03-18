"use client";

import { useState } from "react";

interface JobApp {
  id: string;
  company: string;
  position: string;
  date: string;
  status: string;
}

const STATUS_OPTIONS = ["Applied", "Interviewing", "Offer", "Rejected", "Other"];

function createDemoApps(): JobApp[] {
  return [
    { id: "1", company: "Google", position: "Frontend Engineer", status: "Applied", date: new Date(Date.now() - 5 * 86400000).toISOString().split("T")[0] },
    { id: "2", company: "Meta", position: "Full Stack Developer", status: "Interviewing", date: new Date(Date.now() - 10 * 86400000).toISOString().split("T")[0] },
    { id: "3", company: "Amazon", position: "Software Engineer", status: "Applied", date: new Date(Date.now() - 3 * 86400000).toISOString().split("T")[0] },
    { id: "4", company: "Microsoft", position: "React Developer", status: "Rejected", date: new Date(Date.now() - 15 * 86400000).toISOString().split("T")[0] },
    { id: "5", company: "Apple", position: "Full Stack Engineer", status: "Offer", date: new Date(Date.now() - 20 * 86400000).toISOString().split("T")[0] },
  ];
}

export default function JobApplicationLog() {
  const [apps, setApps] = useState<JobApp[]>(() => {
    const stored = localStorage.getItem("job-applications");
    if (stored) return JSON.parse(stored);

    const demoApps = createDemoApps();
    localStorage.setItem("job-applications", JSON.stringify(demoApps));
    return demoApps;
  });
  const [company, setCompany] = useState("");
  const [position, setPosition] = useState("");
  const [date, setDate] = useState("");
  const [status, setStatus] = useState(STATUS_OPTIONS[0]);

  function formatDate(dateValue: string) {
    if (!dateValue) return "";
    return new Date(dateValue).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }

  function handleAdd(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const normalizedCompany = company.trim();
    const normalizedPosition = position.trim();
    if (!normalizedCompany || !normalizedPosition || !date) return;
    
    const newApp: JobApp = {
      id: Date.now().toString(),
      company: normalizedCompany,
      position: normalizedPosition,
      date,
      status,
    };
    
    const updated = [newApp, ...apps];
    setApps(updated);
    localStorage.setItem("job-applications", JSON.stringify(updated));
    setCompany("");
    setPosition("");
    setDate("");
    setStatus(STATUS_OPTIONS[0]);
  }

  const getStatusColor = (s: string) => {
    const colors: {[key: string]: string} = {
      'Applied': 'bg-blue-500/20 text-blue-300 border-blue-500/30',
      'Interviewing': 'bg-purple-500/20 text-purple-300 border-purple-500/30',
      'Offer': 'bg-green-500/20 text-green-300 border-green-500/30',
      'Rejected': 'bg-red-500/20 text-red-300 border-red-500/30',
      'Other': 'bg-slate-500/20 text-slate-300 border-slate-500/30'
    };
    return colors[s] || colors['Other'];
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 text-white h-full flex flex-col">
      <div className="flex items-center gap-2 sm:gap-3 mb-6 sm:mb-8">
        <span className="text-2xl sm:text-3xl">💼</span>
        <h2 className="text-xl sm:text-2xl font-bold">Job Applications</h2>
      </div>
      
      <form onSubmit={handleAdd} className="mb-6 sm:mb-8 space-y-3 sm:space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          <div>
            <label className="block text-xs sm:text-sm font-semibold text-slate-200 mb-2">Company</label>
            <input
              type="text"
              value={company}
              onChange={e => setCompany(e.target.value)}
              className="w-full bg-white/10 border border-white/20 rounded-lg px-3 sm:px-4 py-2 text-white placeholder-slate-400 focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-colors text-sm"
              placeholder="Company name"
              required
            />
          </div>
          <div>
            <label className="block text-xs sm:text-sm font-semibold text-slate-200 mb-2">Position</label>
            <input
              type="text"
              value={position}
              onChange={e => setPosition(e.target.value)}
              className="w-full bg-white/10 border border-white/20 rounded-lg px-3 sm:px-4 py-2 text-white placeholder-slate-400 focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-colors text-sm"
              placeholder="Job title"
              required
            />
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          <div>
            <label htmlFor="dateApplied" className="block text-xs sm:text-sm font-semibold text-slate-200 mb-2">Date Applied</label>
            <input
              id="dateApplied"
              type="date"
              value={date}
              onChange={e => setDate(e.target.value)}
              className="w-full bg-white/10 border border-white/20 rounded-lg px-3 sm:px-4 py-2 text-white focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-colors text-sm"
              required
            />
          </div>
          <div>
            <label htmlFor="applicationStatus" className="block text-xs sm:text-sm font-semibold text-slate-200 mb-2">Status</label>
            <select
              id="applicationStatus"
              value={status}
              onChange={e => setStatus(e.target.value)}
              className="w-full bg-white/10 border border-white/20 rounded-lg px-3 sm:px-4 py-2 text-white focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-colors text-sm"
            >
              {STATUS_OPTIONS.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>
        </div>
        
        <button type="submit" className="w-full bg-gradient-to-r from-pink-600 to-pink-700 hover:from-pink-700 hover:to-pink-800 text-white font-semibold py-2.5 sm:py-3 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl text-sm sm:text-base">
          ➕ Add Application
        </button>
      </form>
      
      <div className="flex-1 overflow-y-auto">
        <h3 className="text-xs sm:text-sm font-bold text-slate-300 uppercase tracking-wider mb-4">Applications</h3>
        {apps.length === 0 ? (
          <div className="text-center py-8 sm:py-12">
            <p className="text-slate-400 text-xs sm:text-sm">Start tracking your applications here!</p>
          </div>
        ) : (
          <ul className="space-y-2 sm:space-y-3">
            {apps.map((app) => (
              <li key={app.id} className="bg-white/5 border border-white/10 rounded-lg p-3 sm:p-4 hover:bg-white/10 transition-colors">
                <div className="flex justify-between items-start gap-2 sm:gap-3">
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-white text-xs sm:text-sm truncate">{app.company}</h4>
                    <p className="text-xs text-slate-400 mt-1 truncate">{app.position}</p>
                    <p className="text-xs text-slate-500 mt-2">{formatDate(app.date)}</p>
                  </div>
                  <span className={`px-2 sm:px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(app.status)} whitespace-nowrap flex-shrink-0`}>
                    {app.status}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
