"use client";

import { useState, useEffect } from "react";

interface Session {
  date: string;
  duration: string;
}

function getStoredGoals() {
  if (typeof window === "undefined") {
    return { dailyGoal: 60, weeklyGoal: 360 };
  }

  const stored = localStorage.getItem("goals");
  if (!stored) {
    return { dailyGoal: 60, weeklyGoal: 360 };
  }

  const parsed = JSON.parse(stored) as { dailyGoal?: number; weeklyGoal?: number };
  return {
    dailyGoal: parsed.dailyGoal ?? 60,
    weeklyGoal: parsed.weeklyGoal ?? 360,
  };
}

function getSessionTotals() {
  if (typeof window === "undefined") {
    return { todayTotal: 0, weekTotal: 0 };
  }

  const stored = localStorage.getItem("coding-sessions");
  if (!stored) {
    return { todayTotal: 0, weekTotal: 0 };
  }

  const sessions = JSON.parse(stored) as Session[];
  const today = new Date().toLocaleDateString();
  const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);

  let dailySum = 0;
  let weeklySum = 0;

  sessions.forEach((session) => {
    const sessionDate = new Date(session.date);
    const duration = Number(session.duration) || 0;

    if (session.date === today) {
      dailySum += duration;
    }

    if (sessionDate >= sevenDaysAgo) {
      weeklySum += duration;
    }
  });

  return { todayTotal: dailySum, weekTotal: weeklySum };
}

export default function GoalTracker() {
  const initialGoals = getStoredGoals();
  const initialTotals = getSessionTotals();

  const [dailyGoal, setDailyGoal] = useState(initialGoals.dailyGoal);
  const [weeklyGoal, setWeeklyGoal] = useState(initialGoals.weeklyGoal);
  const [todayTotal, setTodayTotal] = useState(initialTotals.todayTotal);
  const [weekTotal, setWeekTotal] = useState(initialTotals.weekTotal);

  useEffect(() => {
    const interval = setInterval(() => {
      const totals = getSessionTotals();
      setTodayTotal(totals.todayTotal);
      setWeekTotal(totals.weekTotal);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  function handleUpdateGoals() {
    const goals = { dailyGoal, weeklyGoal };
    localStorage.setItem("goals", JSON.stringify(goals));
  }

  const dailyProgress = Math.min((todayTotal / dailyGoal) * 100, 100);
  const weeklyProgress = Math.min((weekTotal / weeklyGoal) * 100, 100);

  return (
    <div className="p-4 sm:p-6 lg:p-8 text-white h-full flex flex-col">
      <div className="flex items-center gap-2 sm:gap-3 mb-6 sm:mb-8">
        <span className="text-2xl sm:text-3xl">🏃</span>
        <h2 className="text-xl sm:text-2xl font-bold">Goals & Progress</h2>
      </div>

      <div className="space-y-6 sm:space-y-8">
        {/* Daily Goal */}
        <div className="space-y-2 sm:space-y-3">
          <div className="flex justify-between items-end gap-2">
            <label className="text-xs sm:text-sm font-semibold text-slate-200">Daily Goal</label>
            <div className="flex items-baseline gap-1 sm:gap-2 text-right">
              <span className={`text-base sm:text-xl font-bold ${todayTotal >= dailyGoal ? 'text-green-400' : 'text-indigo-400'}`}>{todayTotal}</span>
              <span className="text-xs sm:text-sm text-slate-400">/ {dailyGoal} min</span>
            </div>
          </div>
          
          <input
            id="dailyGoalInput"
            type="number"
            value={dailyGoal}
            onChange={(e) => setDailyGoal(Number(e.target.value) || 0)}
            className="w-full bg-white/10 border border-white/20 rounded-lg px-3 sm:px-4 py-2 text-white placeholder-slate-400 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors text-sm"
            min="1"
            aria-label="Daily goal in minutes"
          />

          <progress
            className="w-full h-2 sm:h-3 [&::-webkit-progress-bar]:rounded-full [&::-webkit-progress-bar]:bg-white/10 [&::-webkit-progress-value]:rounded-full [&::-webkit-progress-value]:bg-gradient-to-r [&::-webkit-progress-value]:from-purple-500 [&::-webkit-progress-value]:to-indigo-500"
            value={todayTotal}
            max={Math.max(dailyGoal, 1)}
            aria-label={`Daily goal progress: ${Math.round(dailyProgress)}%`}
          />
          <div className="text-xs text-slate-400">
            {dailyProgress >= 100 ? `✅ Goal reached! +${Math.round(todayTotal - dailyGoal)} min extra` : `${Math.round(dailyProgress)}% of daily goal`}
          </div>
        </div>
        
        {/* Weekly Goal */}
        <div className="space-y-2 sm:space-y-3">
          <div className="flex justify-between items-end gap-2">
            <label className="text-xs sm:text-sm font-semibold text-slate-200">Weekly Goal</label>
            <div className="flex items-baseline gap-1 sm:gap-2 text-right">
              <span className={`text-base sm:text-xl font-bold ${weekTotal >= weeklyGoal ? 'text-green-400' : 'text-purple-400'}`}>{weekTotal}</span>
              <span className="text-xs sm:text-sm text-slate-400">/ {weeklyGoal} min</span>
            </div>
          </div>
          
          <input
            id="weeklyGoalInput"
            type="number"
            value={weeklyGoal}
            onChange={(e) => setWeeklyGoal(Number(e.target.value) || 0)}
            className="w-full bg-white/10 border border-white/20 rounded-lg px-3 sm:px-4 py-2 text-white placeholder-slate-400 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors text-sm"
            min="1"
            aria-label="Weekly goal in minutes"
          />

          <progress
            className="w-full h-2 sm:h-3 [&::-webkit-progress-bar]:rounded-full [&::-webkit-progress-bar]:bg-white/10 [&::-webkit-progress-value]:rounded-full [&::-webkit-progress-value]:bg-gradient-to-r [&::-webkit-progress-value]:from-purple-500 [&::-webkit-progress-value]:to-pink-500"
            value={weekTotal}
            max={Math.max(weeklyGoal, 1)}
            aria-label={`Weekly goal progress: ${Math.round(weeklyProgress)}%`}
          />
          <div className="text-xs text-slate-400">
            {weeklyProgress >= 100 ? `✅ Goal reached! +${Math.round(weekTotal - weeklyGoal)} min extra` : `${Math.round(weeklyProgress)}% of weekly goal`}
          </div>
        </div>

        <button
          onClick={handleUpdateGoals}
          className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-semibold py-2.5 sm:py-3 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl text-sm sm:text-base"
        >
          💾 Update Goals
        </button>
      </div>
    </div>
  );
}
