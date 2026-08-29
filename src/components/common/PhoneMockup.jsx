import React from 'react';
import { Smartphone, Check, TrendingUp, Bell, Heart, Activity, Play, Zap, Shield, Sparkles } from 'lucide-react';

export default function PhoneMockupSet({ type = 'fintech' }) {
  if (type === 'fintech') {
    return (
      <div className="relative flex items-center justify-center gap-3 sm:gap-4 py-4 max-w-md mx-auto">
        {/* Phone 1 (Left: Blue theme) */}
        <div className="w-28 sm:w-36 h-56 sm:h-72 bg-gradient-to-b from-blue-600 to-indigo-800 rounded-2xl sm:rounded-3xl p-2 sm:p-2.5 shadow-xl border-4 border-slate-800 flex flex-col justify-between transform -rotate-3 hover:rotate-0 transition-transform duration-300">
          <div className="flex justify-between items-center text-[8px] text-blue-200 px-1 pt-1">
            <span>9:41</span>
            <div className="w-8 h-2 bg-slate-900 rounded-full" />
            <span>100%</span>
          </div>
          <div className="my-auto text-center text-white px-2">
            <div className="w-7 h-7 sm:w-9 sm:h-9 bg-white/20 backdrop-blur rounded-xl mx-auto flex items-center justify-center mb-2">
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-300" />
            </div>
            <div className="text-[10px] sm:text-xs font-bold">$24,500.80</div>
            <div className="text-[7px] sm:text-[9px] text-blue-200 mt-0.5">Total Balance</div>
            <div className="mt-3 flex gap-1 justify-center">
              <div className="w-7 h-4 bg-orange-500 rounded text-[7px] flex items-center justify-center font-bold">Pay</div>
              <div className="w-7 h-4 bg-white/20 rounded text-[7px] flex items-center justify-center">Send</div>
            </div>
          </div>
          <div className="bg-slate-900/40 rounded-lg p-1 text-[7px] text-blue-100 flex justify-around">
            <span>● Home</span>
            <span>Cards</span>
          </div>
        </div>

        {/* Phone 2 (Center: Main Dashboard - Raised) */}
        <div className="w-32 sm:w-40 h-64 sm:h-80 bg-white rounded-2xl sm:rounded-3xl p-2.5 shadow-2xl border-4 border-slate-800 flex flex-col justify-between z-10 transform scale-105">
          <div className="flex justify-between items-center text-[9px] text-slate-500 px-1">
            <span>9:41</span>
            <div className="w-10 h-2.5 bg-slate-900 rounded-full" />
            <div className="flex gap-1 text-[8px]">📶 🔋</div>
          </div>
          
          <div className="space-y-2 mt-1 px-1">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=50&auto=format&fit=crop&q=80" className="w-5 h-5 rounded-full" alt="avatar" />
                <span className="text-[9px] font-bold text-slate-800">Hi, Alex</span>
              </div>
              <Bell className="w-3 h-3 text-slate-400" />
            </div>

            {/* Mini Card */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl p-2 text-[8px] shadow-sm">
              <div className="text-[7px] text-blue-200">Platinum Card</div>
              <div className="font-bold text-[10px] my-0.5">**** 8492</div>
              <div className="flex justify-between text-[7px] text-blue-100">
                <span>Exp 08/29</span>
                <span>VISA</span>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-3 gap-1 text-center text-[7px]">
              <div className="bg-blue-50 text-blue-600 rounded p-1 font-semibold">Transfer</div>
              <div className="bg-indigo-50 text-indigo-600 rounded p-1 font-semibold">Bills</div>
              <div className="bg-purple-50 text-purple-600 rounded p-1 font-semibold">Invest</div>
            </div>

            {/* Mini list */}
            <div className="space-y-1 text-[7px]">
              <div className="flex justify-between items-center text-slate-700 bg-slate-50 p-1 rounded">
                <span>Spotify Premium</span>
                <span className="font-bold text-red-500">-$9.99</span>
              </div>
              <div className="flex justify-between items-center text-slate-700 bg-slate-50 p-1 rounded">
                <span>Salary Deposit</span>
                <span className="font-bold text-green-600">+$4,200</span>
              </div>
            </div>
          </div>

          <div className="border-t pt-1 flex justify-around text-[8px] text-slate-400">
            <span className="text-blue-600 font-bold">Home</span>
            <span>Analytics</span>
            <span>Profile</span>
          </div>
        </div>

        {/* Phone 3 (Right: Orange/Red Stats) */}
        <div className="w-28 sm:w-36 h-56 sm:h-72 bg-gradient-to-b from-orange-50 to-pink-50 rounded-2xl sm:rounded-3xl p-2 sm:p-2.5 shadow-xl border-4 border-slate-800 flex flex-col justify-between transform rotate-3 hover:rotate-0 transition-transform duration-300">
          <div className="flex justify-between items-center text-[8px] text-slate-400 px-1 pt-1">
            <span>9:41</span>
            <div className="w-8 h-2 bg-slate-900 rounded-full" />
            <span>⚡</span>
          </div>
          <div className="space-y-1.5 px-1">
            <div className="text-[9px] font-bold text-slate-800">Weekly Savings</div>
            <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
              <div className="bg-orange-500 h-full w-3/4 rounded-full" />
            </div>
            <div className="bg-white p-1.5 rounded-lg shadow-xs text-[8px] space-y-1">
              <div className="flex items-center gap-1 text-orange-600 font-bold">
                <TrendingUp className="w-3 h-3" /> +18.4%
              </div>
              <div className="text-[7px] text-slate-500">Saved $420 this week</div>
            </div>
            <div className="bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg p-1.5 text-center text-[8px] font-bold shadow-xs">
              Boost Goal
            </div>
          </div>
          <div className="text-center text-[7px] text-slate-400">IK Fintech v2.4</div>
        </div>
      </div>
    );
  }

  if (type === 'health') {
    return (
      <div className="relative flex items-center justify-center gap-3 sm:gap-4 py-4 max-w-md mx-auto">
        {/* Screen 1: Dark Mode Telemetry */}
        <div className="w-28 sm:w-36 h-56 sm:h-72 bg-slate-900 text-white rounded-2xl sm:rounded-3xl p-2.5 shadow-xl border-4 border-slate-800 flex flex-col justify-between transform -rotate-3 hover:rotate-0 transition-transform duration-300">
          <div className="flex justify-between items-center text-[8px] text-slate-400">
            <span>9:41</span>
            <div className="w-8 h-2 bg-slate-800 rounded-full" />
            <span>❤️</span>
          </div>
          <div className="text-center space-y-1">
            <div className="w-10 h-10 sm:w-12 sm:h-12 border-4 border-teal-400 border-t-emerald-500 rounded-full mx-auto flex items-center justify-center font-bold text-[9px]">
              78 <span className="text-[6px] text-teal-300 ml-0.5">bpm</span>
            </div>
            <div className="text-[8px] text-teal-300 font-semibold">Active Workout</div>
            <div className="text-[7px] text-slate-400">428 kcal burned</div>
          </div>
          <div className="bg-slate-800/80 rounded p-1 text-[7px] text-teal-200 text-center">
            GPS Tracking: ON
          </div>
        </div>

        {/* Screen 2: 6 Colorful Widget Grid (Center) */}
        <div className="w-32 sm:w-40 h-64 sm:h-80 bg-slate-950 text-white rounded-2xl sm:rounded-3xl p-2.5 shadow-2xl border-4 border-slate-800 flex flex-col justify-between z-10 transform scale-105">
          <div className="flex justify-between items-center text-[9px] text-slate-400">
            <span>9:41</span>
            <div className="w-10 h-2.5 bg-slate-800 rounded-full" />
            <span>🔋</span>
          </div>

          <div className="space-y-1.5 my-auto">
            <div className="text-[10px] font-bold text-teal-400">Daily Dashboard</div>
            {/* 6 colored widgets matching screenshot */}
            <div className="grid grid-cols-2 gap-1 text-[8px]">
              <div className="bg-emerald-500/20 border border-emerald-500/40 rounded-lg p-1.5 text-emerald-300 font-bold">
                👟 8,420
                <div className="text-[6px] text-emerald-200 font-normal">Steps</div>
              </div>
              <div className="bg-blue-500/20 border border-blue-500/40 rounded-lg p-1.5 text-blue-300 font-bold">
                💧 2.1L
                <div className="text-[6px] text-blue-200 font-normal">Water</div>
              </div>
              <div className="bg-pink-500/20 border border-pink-500/40 rounded-lg p-1.5 text-pink-300 font-bold">
                🔥 620 kcal
                <div className="text-[6px] text-pink-200 font-normal">Burned</div>
              </div>
              <div className="bg-amber-500/20 border border-amber-500/40 rounded-lg p-1.5 text-amber-300 font-bold">
                😴 7h 45m
                <div className="text-[6px] text-amber-200 font-normal">Sleep</div>
              </div>
              <div className="bg-purple-500/20 border border-purple-500/40 rounded-lg p-1.5 text-purple-300 font-bold">
                ⚡ 92%
                <div className="text-[6px] text-purple-200 font-normal">Recovery</div>
              </div>
              <div className="bg-rose-500/20 border border-rose-500/40 rounded-lg p-1.5 text-rose-300 font-bold">
                🎯 Goal Met
                <div className="text-[6px] text-rose-200 font-normal">Day 14 Streak</div>
              </div>
            </div>
          </div>

          <div className="bg-teal-500 text-slate-950 font-bold text-[8px] py-1 rounded text-center">
            Start New Activity
          </div>
        </div>

        {/* Screen 3: Graph Telemetry */}
        <div className="w-28 sm:w-36 h-56 sm:h-72 bg-slate-900 text-white rounded-2xl sm:rounded-3xl p-2.5 shadow-xl border-4 border-slate-800 flex flex-col justify-between transform rotate-3 hover:rotate-0 transition-transform duration-300">
          <div className="flex justify-between items-center text-[8px] text-slate-400">
            <span>9:41</span>
            <div className="w-8 h-2 bg-slate-800 rounded-full" />
            <span>📊</span>
          </div>
          <div className="space-y-1">
            <div className="text-[8px] font-bold text-teal-400">Weekly Progress</div>
            <div className="flex items-end gap-1 h-14 bg-slate-800/60 p-1 rounded">
              <div className="w-2.5 bg-teal-400 h-6 rounded-t" />
              <div className="w-2.5 bg-teal-400 h-9 rounded-t" />
              <div className="w-2.5 bg-teal-400 h-12 rounded-t" />
              <div className="w-2.5 bg-teal-400 h-7 rounded-t" />
              <div className="w-2.5 bg-teal-300 h-14 rounded-t" />
              <div className="w-2.5 bg-teal-400 h-10 rounded-t" />
              <div className="w-2.5 bg-teal-500 h-11 rounded-t" />
            </div>
            <div className="text-[7px] text-slate-400 text-center">+24% vs last week</div>
          </div>
          <div className="text-[7px] text-center text-teal-300">Sync with Apple Watch</div>
        </div>
      </div>
    );
  }

  // Mindfulness / Yoga type (Pink & Lilac theme)
  return (
    <div className="relative flex items-center justify-center gap-3 sm:gap-4 py-4 max-w-md mx-auto">
      {/* Screen 1: Yoga Illustration */}
      <div className="w-28 sm:w-36 h-56 sm:h-72 bg-gradient-to-b from-pink-100 to-purple-100 rounded-2xl sm:rounded-3xl p-2.5 shadow-xl border-4 border-slate-800 flex flex-col justify-between transform -rotate-3 hover:rotate-0 transition-transform duration-300">
        <div className="flex justify-between items-center text-[8px] text-pink-700">
          <span>9:41</span>
          <div className="w-8 h-2 bg-slate-800 rounded-full" />
          <span>🌸</span>
        </div>
        <div className="text-center space-y-1 my-auto">
          <div className="w-12 h-12 bg-pink-200 rounded-full mx-auto flex items-center justify-center text-xl">
            🧘‍♀️
          </div>
          <div className="text-[9px] font-bold text-purple-900">Morning Calm</div>
          <div className="text-[7px] text-purple-700">15 min guided audio</div>
        </div>
        <div className="bg-purple-600 text-white rounded p-1 text-[7px] text-center font-bold">
          Begin Session
        </div>
      </div>

      {/* Screen 2: Audio Session & Playlists (Center) */}
      <div className="w-32 sm:w-40 h-64 sm:h-80 bg-gradient-to-b from-purple-50 to-pink-50 rounded-2xl sm:rounded-3xl p-2.5 shadow-2xl border-4 border-slate-800 flex flex-col justify-between z-10 transform scale-105">
        <div className="flex justify-between items-center text-[9px] text-purple-800">
          <span>9:41</span>
          <div className="w-10 h-2.5 bg-slate-800 rounded-full" />
          <span>🎧</span>
        </div>

        <div className="space-y-2 my-auto px-1">
          <div className="text-[10px] font-extrabold text-purple-900">Mindfulness Meditations</div>
          <div className="space-y-1">
            <div className="bg-white/90 p-1.5 rounded-lg shadow-xs flex items-center justify-between text-[7px]">
              <div>
                <div className="font-bold text-purple-900">Deep Sleep Waves</div>
                <div className="text-slate-500">20 mins • Ambient</div>
              </div>
              <Play className="w-3.5 h-3.5 text-pink-600 fill-pink-600" />
            </div>
            <div className="bg-white/90 p-1.5 rounded-lg shadow-xs flex items-center justify-between text-[7px]">
              <div>
                <div className="font-bold text-purple-900">Stress Relief Breath</div>
                <div className="text-slate-500">10 mins • Guided</div>
              </div>
              <Play className="w-3.5 h-3.5 text-pink-600 fill-pink-600" />
            </div>
            <div className="bg-white/90 p-1.5 rounded-lg shadow-xs flex items-center justify-between text-[7px]">
              <div>
                <div className="font-bold text-purple-900">Focus & Creativity</div>
                <div className="text-slate-500">25 mins • Binaural</div>
              </div>
              <Play className="w-3.5 h-3.5 text-pink-600 fill-pink-600" />
            </div>
          </div>
        </div>

        <div className="border-t border-purple-200 pt-1 text-center text-[7px] text-purple-700 font-semibold">
          Daily Streak: 21 Days 🔥
        </div>
      </div>

      {/* Screen 3: Journal & Wellness Check */}
      <div className="w-28 sm:w-36 h-56 sm:h-72 bg-gradient-to-b from-purple-100 to-pink-100 rounded-2xl sm:rounded-3xl p-2.5 shadow-xl border-4 border-slate-800 flex flex-col justify-between transform rotate-3 hover:rotate-0 transition-transform duration-300">
        <div className="flex justify-between items-center text-[8px] text-purple-800">
          <span>9:41</span>
          <div className="w-8 h-2 bg-slate-800 rounded-full" />
          <span>✨</span>
        </div>
        <div className="space-y-1.5 px-1">
          <div className="text-[8px] font-bold text-purple-900">Mood Check-in</div>
          <div className="flex justify-between text-base px-1">
            <span>😊</span>
            <span>😌</span>
            <span>🌿</span>
            <span>✨</span>
          </div>
          <div className="bg-white/80 p-1.5 rounded text-[7px] text-purple-900">
            "Feeling grateful and centered today."
          </div>
        </div>
        <div className="text-center text-[7px] text-pink-600 font-bold">
          Save Reflection
        </div>
      </div>
    </div>
  );
}
