import React from 'react';
import { Flame, Shield, Compass, BookOpen, Repeat, Rocket, FileText } from 'lucide-react';
import type { KaggleTier } from '../types';
import { getNextTierThreshold } from '../hooks/useVantageStore';

interface NavbarProps {
  activeTab: 'home' | 'sheets' | 'revision' | 'launchpad' | 'notes';
  setActiveTab: (tab: 'home' | 'sheets' | 'revision' | 'launchpad' | 'notes') => void;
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

  return (
    <header className="sticky top-0 z-50 header-glass">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Brand & Tabs */}
        <div className="flex items-center gap-8">
          <button 
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-3 group text-left transition-opacity hover:opacity-90"
            title="Vantage Home"
          >
            <img 
              src="/vantage-icon.png" 
              alt="Vantage" 
              className="h-7 w-auto object-contain transition-transform group-hover:scale-105" 
            />
            <div className="flex items-baseline gap-2">
              <span className="font-brand text-[19px] font-bold tracking-tight text-[#f4f4f6] leading-none">
                Vantage
              </span>
              <span className="hidden text-[11px] font-mono text-zinc-500 sm:inline tracking-wider">// 90-DAY ENGINE</span>
            </div>
          </button>

          <nav className="flex items-center gap-1.5 p-1 rounded-lg bg-[#141417] border border-white/[0.06]">
            <button
              onClick={() => setActiveTab('home')}
              className={`flex items-center gap-2 rounded-md px-3 py-1.5 text-xs font-medium transition-all ${
                activeTab === 'home'
                  ? 'bg-[#202026] text-white shadow-xs'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Compass className={`h-3.5 w-3.5 ${activeTab === 'home' ? 'text-orange-400' : 'text-zinc-500'}`} />
              <span>Home</span>
            </button>

            <button
              onClick={() => setActiveTab('sheets')}
              className={`flex items-center gap-2 rounded-md px-3 py-1.5 text-xs font-medium transition-all ${
                activeTab === 'sheets'
                  ? 'bg-[#202026] text-white shadow-xs'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <BookOpen className={`h-3.5 w-3.5 ${activeTab === 'sheets' ? 'text-orange-400' : 'text-zinc-500'}`} />
              <span>Sheets</span>
            </button>

            <button
              onClick={() => setActiveTab('revision')}
              className={`flex items-center gap-2 rounded-md px-3 py-1.5 text-xs font-medium transition-all ${
                activeTab === 'revision'
                  ? 'bg-[#202026] text-white shadow-xs'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Repeat className={`h-3.5 w-3.5 ${activeTab === 'revision' ? 'text-orange-400' : 'text-zinc-500'}`} />
              <span>Revision</span>
            </button>

            <button
              onClick={() => setActiveTab('launchpad')}
              className={`flex items-center gap-2 rounded-md px-3 py-1.5 text-xs font-medium transition-all ${
                activeTab === 'launchpad'
                  ? 'bg-[#202026] text-white shadow-xs'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Rocket className={`h-3.5 w-3.5 ${activeTab === 'launchpad' ? 'text-orange-400' : 'text-zinc-500'}`} />
              <span>Launchpad</span>
            </button>

            <button
              onClick={() => setActiveTab('notes')}
              className={`flex items-center gap-2 rounded-md px-3 py-1.5 text-xs font-medium transition-all ${
                activeTab === 'notes'
                  ? 'bg-[#202026] text-white shadow-xs'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <FileText className={`h-3.5 w-3.5 ${activeTab === 'notes' ? 'text-orange-400' : 'text-zinc-500'}`} />
              <span>Notes</span>
            </button>
          </nav>
        </div>

        {/* Status Indicators */}
        <div className="flex items-center gap-2.5">
          {/* Kaggle Tier Card */}
          <div className="hidden sm:flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#141417] px-3 py-1 text-xs font-medium">
            <span className="text-zinc-300 font-semibold">
              {tier}
            </span>
            <span className="text-zinc-600">•</span>
            <div className="flex items-center gap-1.5 text-zinc-400 font-mono text-[11px]">
              <span className="text-zinc-200 font-medium">{xp.toLocaleString()}</span>
              <span className="text-zinc-500">/ {targetXP} XP</span>
            </div>
            <div className="h-1.5 w-12 overflow-hidden rounded-full bg-zinc-800/80">
              <div
                className="h-full bg-gradient-to-r from-orange-500 to-amber-500 transition-all duration-500"
                style={{ width: `${tierProgress}%` }}
              />
            </div>
          </div>

          {/* Daily Streak */}
          <div className="flex items-center gap-1.5 rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1 text-xs font-medium text-orange-300">
            <Flame className="h-3.5 w-3.5 text-orange-400 fill-orange-400/30" />
            <span className="font-mono">{streak}d</span>
          </div>

          {/* Resilience Shield */}
          <div className="hidden md:flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#141417] px-2.5 py-1 text-xs font-mono text-zinc-400" title="Resilience Shield protects streak">
            <Shield className="h-3.5 w-3.5 text-zinc-400" />
            <span>{shields}</span>
          </div>
        </div>
      </div>
    </header>
  );
};
