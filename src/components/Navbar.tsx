import React from 'react';
import { Flame, Shield, Compass, BookOpen, Repeat, FileText } from 'lucide-react';
import type { KaggleTier } from '../types';
import { getNextTierThreshold } from '../hooks/useVantageStore';

interface NavbarProps {
  activeTab: 'home' | 'sheets' | 'revision' | 'notes';
  setActiveTab: (tab: 'home' | 'sheets' | 'revision' | 'notes') => void;
  xp: number;
  tier: KaggleTier;
  streak: number;
  shields: number;
  solvedCount: number;
  totalCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  xp,
  tier,
  streak,
  shields
}) => {
  const { targetXP } = getNextTierThreshold(xp);
  const tierProgress = Math.min(100, Math.round((xp / targetXP) * 100));

  const tierColors: Record<KaggleTier, string> = {
    Novice: 'text-zinc-400 border-zinc-700 bg-zinc-800/50',
    Contributor: 'text-cyan-400 border-cyan-800/60 bg-cyan-950/30',
    Specialist: 'text-emerald-400 border-emerald-800/60 bg-emerald-950/30',
    Expert: 'text-purple-400 border-purple-800/60 bg-purple-950/30',
    Master: 'text-amber-400 border-amber-800/60 bg-amber-950/30',
    Grandmaster: 'text-rose-400 border-rose-800/60 bg-rose-950/30'
  };

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-[#09090b]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Brand & Tabs */}
        <div className="flex items-center gap-8">
          <button 
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-2.5 group text-left transition-opacity hover:opacity-95"
            title="Vantage Home"
          >
            <img 
              src="/vantage-icon.png" 
              alt="Vantage" 
              className="h-7 w-auto object-contain transition-transform group-hover:scale-105" 
            />
            <div className="flex items-baseline gap-2">
              <span className="font-brand text-lg font-bold tracking-tight text-white leading-none">
                Vantage
              </span>
              <span className="hidden text-[10px] font-mono text-zinc-500 sm:inline tracking-wider">// 90-DAY ENGINE</span>
            </div>
          </button>

          <nav className="flex items-center gap-1">
            <button
              onClick={() => setActiveTab('home')}
              className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-all ${
                activeTab === 'home'
                  ? 'bg-zinc-800 text-zinc-100 shadow-sm'
                  : 'text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-200'
              }`}
            >
              <Compass className="h-3.5 w-3.5" />
              <span>Home</span>
            </button>

            <button
              onClick={() => setActiveTab('sheets')}
              className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-all ${
                activeTab === 'sheets'
                  ? 'bg-zinc-800 text-zinc-100 shadow-sm'
                  : 'text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-200'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Sheets</span>
            </button>

            <button
              onClick={() => setActiveTab('revision')}
              className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-all ${
                activeTab === 'revision'
                  ? 'bg-zinc-800 text-zinc-100 shadow-sm'
                  : 'text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-200'
              }`}
            >
              <Repeat className="h-3.5 w-3.5" />
              <span>Revision</span>
            </button>

            <button
              onClick={() => setActiveTab('notes')}
              className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-all ${
                activeTab === 'notes'
                  ? 'bg-zinc-800 text-zinc-100 shadow-sm'
                  : 'text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-200'
              }`}
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Notes</span>
            </button>
          </nav>
        </div>

        {/* Status Indicators */}
        <div className="flex items-center gap-3">
          {/* Kaggle Tier Card */}
          <div className="hidden sm:flex items-center gap-2 rounded-full border px-2.5 py-1 text-xs font-mono font-medium shadow-xs transition-colors border-zinc-800 bg-zinc-900/60">
            <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold border ${tierColors[tier]}`}>
              {tier}
            </span>
            <div className="flex items-center gap-1.5 text-zinc-400">
              <span className="text-zinc-200 font-semibold">{xp.toLocaleString()}</span>
              <span className="text-[10px] text-zinc-500">/ {targetXP} XP</span>
            </div>
            <div className="h-1.5 w-12 overflow-hidden rounded-full bg-zinc-800">
              <div
                className="h-full bg-emerald-500 transition-all duration-500"
                style={{ width: `${tierProgress}%` }}
              />
            </div>
          </div>

          {/* Daily Streak */}
          <div className="flex items-center gap-1.5 rounded-md border border-amber-900/40 bg-amber-950/20 px-2.5 py-1 text-xs font-mono font-medium text-amber-300">
            <Flame className="h-3.5 w-3.5 text-amber-400 fill-amber-400/20" />
            <span>{streak}d</span>
          </div>

          {/* Resilience Shield */}
          <div className="hidden md:flex items-center gap-1.5 rounded-md border border-emerald-900/40 bg-emerald-950/20 px-2 py-1 text-xs font-mono text-emerald-300" title="Resilience Shield protects streak against emergency lab submissions">
            <Shield className="h-3.5 w-3.5 text-emerald-400" />
            <span>{shields}</span>
          </div>
        </div>
      </div>
    </header>
  );
};
