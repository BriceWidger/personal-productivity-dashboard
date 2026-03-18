"use client";

import dynamic from "next/dynamic";

const CodingSessionTracker = dynamic(() => import("./CodingSessionTracker"), { ssr: false });
const GoalTracker = dynamic(() => import("./GoalTracker"), { ssr: false });
const JobApplicationLog = dynamic(() => import("./JobApplicationLog"), { ssr: false });
const TodoList = dynamic(() => import("./TodoList"), { ssr: false });

export default function Home() {
  function handleResetDashboard() {
    const shouldReset = window.confirm("Reset all dashboard data to demo defaults?");
    if (!shouldReset) return;

    localStorage.removeItem("coding-sessions");
    localStorage.removeItem("goals");
    localStorage.removeItem("job-applications");
    localStorage.removeItem("todos");
    window.location.reload();
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900 p-0 flex flex-col">
      <header className="w-full bg-white/5 backdrop-blur-md border-b border-white/10 py-6 px-4 sm:py-8 sm:px-6 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="relative w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg sm:rounded-xl flex items-center justify-center shadow-lg flex-shrink-0">
                <span className="text-white font-bold text-base sm:text-lg">📊</span>
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">Dashboard</h1>
                <p className="text-indigo-300 text-xs sm:text-sm font-medium">Track your productivity with local-first tools</p>
              </div>
            </div>
          </div>
          <div className="mt-4 flex justify-end">
            <button
              onClick={handleResetDashboard}
              className="text-xs sm:text-sm bg-white/10 hover:bg-white/20 text-slate-200 border border-white/20 px-3 py-2 rounded-lg transition-colors"
            >
              Reset Data
            </button>
          </div>
        </div>
      </header>

      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          <section className="rounded-xl sm:rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-indigo-500/30 hover:bg-white/10 transition-all duration-300 overflow-hidden shadow-lg h-full">
            <CodingSessionTracker />
          </section>
          <section className="rounded-xl sm:rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-purple-500/30 hover:bg-white/10 transition-all duration-300 overflow-hidden shadow-lg h-full">
            <GoalTracker />
          </section>
          <section className="rounded-xl sm:rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-pink-500/30 hover:bg-white/10 transition-all duration-300 overflow-hidden shadow-lg h-full">
            <JobApplicationLog />
          </section>
          <section className="rounded-xl sm:rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-green-500/30 hover:bg-white/10 transition-all duration-300 overflow-hidden shadow-lg h-full">
            <TodoList />
          </section>
        </div>
      </div>

      <footer className="w-full text-center py-6 sm:py-8 px-4 border-t border-white/10 mt-8">
        <p className="text-xs sm:text-sm text-slate-400">&copy; Personal Productivity Dashboard. Built with Next.js & Tailwind CSS.</p>
      </footer>
    </main>
  );
}