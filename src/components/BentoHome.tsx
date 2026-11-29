import React, { useState, useMemo } from 'react';
import {
  CheckCircle2,
  Circle,
  Plus,
  Trash2,
  AlertCircle,
  Calendar,
  TrendingUp,
  Clock,
  ArrowRight,
  Check,
  Rocket
} from 'lucide-react';
import type { DailyTask, Deadline, RevisionItem, Problem, UserStats, OpportunityItem } from '../types';

interface BentoHomeProps {
  tasks: DailyTask[];
  deadlines: Deadline[];
  revisions: RevisionItem[];
  problems: Problem[];
  stats: UserStats;
  opportunities?: OpportunityItem[];
  onNavigateToLaunchpad?: () => void;
  toggleTask: (id: string) => void;
  addTask: (title: string, category: DailyTask['category'], priority: DailyTask['priority']) => void;
  deleteTask: (id: string) => void;
  metrics: {
    totalProblems: number;
    solvedCount: number;
    revisitCount: number;
    todoCount: number;
    easySolved: number;
    medSolved: number;
    hardSolved: number;
    totalEasy: number;
    totalMed: number;
    totalHard: number;
    paceDelta: number;
    currentDayNumber: number;
  };
  onNavigateToSheets: () => void;
  onNavigateToRevision: () => void;
  retestRevision: (id: string) => void;
}

export const BentoHome: React.FC<BentoHomeProps> = ({
  tasks,
  deadlines,
  revisions,
  problems,
  stats,
  opportunities = [],
  onNavigateToLaunchpad,
  toggleTask,
  addTask,
  deleteTask,
  metrics,
  onNavigateToSheets,
  onNavigateToRevision,
  retestRevision
}) => {
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskCategory, setNewTaskCategory] = useState<DailyTask['category']>('dsa_quota');

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    addTask(newTaskTitle.trim(), newTaskCategory, 'normal');
    setNewTaskTitle('');
  };

  const solvedPercentage = Math.round((metrics.solvedCount / Math.max(1, metrics.totalProblems)) * 100);
  const completedTasks = tasks.filter(t => t.completed).length;

  const dueRevisions = revisions.filter(r => !r.completed);

  const [heatmapYear, setHeatmapYear] = useState<number>(2026);
  const [hoveredCell, setHoveredCell] = useState<{
    text: string;
    x: number;
    y: number;
  } | null>(null);

  // GitHub contribution graph logic:
  // - Current year (2026 / last year): shows rolling 52 weeks up to today (Nov -> Nov). Title: "260 problems solved in the last year".
  // - Past year (2025): shows full calendar year Jan 1 -> Dec 31. Title: "218 problems solved in 2025".
  // - Future rollover: when today moves to 2027, Jan 2027 seamlessly rolls in right after Dec, and Jan 2026 rolls off.
  // - Exact vector SVG rendering: viewBox 0 0 720 112, locked Mon/Wed/Fri labels, zero scrollbars.
  const heatmapData = useMemo(() => {
    const isLastYear = heatmapYear === 2026;
    const today = new Date(2026, 10, 28); // Saturday, Nov 28, 2026

    let startSun: Date;
    let totalWeeks: number;

    if (isLastYear) {
      // Rolling 52 weeks ending on today's week Saturday (Nov 28, 2026)
      totalWeeks = 52;
      startSun = new Date(today);
      startSun.setDate(today.getDate() - (52 * 7 - 1));
    } else {
      // Calendar year 2025: Sunday Dec 29, 2024 to Saturday Jan 3, 2026 (53 weeks)
      const jan1 = new Date(heatmapYear, 0, 1);
      const sunOffset = jan1.getDay(); // 0 is Sunday, 3 is Wednesday
      startSun = new Date(jan1);
      startSun.setDate(jan1.getDate() - sunOffset);

      const dec31 = new Date(heatmapYear, 11, 31);
      const satOffset = 6 - dec31.getDay();
      const endSat = new Date(dec31);
      endSat.setDate(dec31.getDate() + satOffset);

      totalWeeks = Math.round((endSat.getTime() - startSun.getTime()) / (7 * 86400000));
    }

    // Precise Month Labels positioned directly over columns (exact GitHub alignment):
    const monthLabels: { label: string; col: number }[] = [];
    if (isLastYear) {
      monthLabels.push(
        { label: 'Nov', col: 0 },
        { label: 'Dec', col: 2 },
        { label: 'Jan', col: 5 },
        { label: 'Feb', col: 9 },
        { label: 'Mar', col: 13 },
        { label: 'Apr', col: 17 },
        { label: 'May', col: 21 },
        { label: 'Jun', col: 26 },
        { label: 'Jul', col: 30 },
        { label: 'Aug', col: 34 },
        { label: 'Sep', col: 39 },
        { label: 'Oct', col: 43 },
        { label: 'Nov', col: 48 }
      );
    } else {
      monthLabels.push(
        { label: 'Jan', col: 0 },
        { label: 'Feb', col: 4 },
        { label: 'Mar', col: 8 },
        { label: 'Apr', col: 13 },
        { label: 'May', col: 17 },
        { label: 'Jun', col: 22 },
        { label: 'Jul', col: 26 },
        { label: 'Aug', col: 30 },
        { label: 'Sep', col: 35 },
        { label: 'Oct', col: 39 },
        { label: 'Nov', col: 43 },
        { label: 'Dec', col: 48 }
      );
    }

    let totalYearSolves = 0;
    const weeks: {
      weekIndex: number;
      days: {
        dateStr: string;
        formattedDate: string;
        dayOfWeek: number;
        count: number;
        level: 0 | 1 | 2 | 3 | 4;
        invisible?: boolean;
      }[];
    }[] = [];

    for (let w = 0; w < totalWeeks; w++) {
      const days = [];

      for (let d = 0; d < 7; d++) {
        const dayDate = new Date(startSun.getTime() + (w * 7 + d) * 86400000);
        const dateStr = dayDate.toISOString().split('T')[0];

        // Format like GitHub: "November 28th, 2026"
        const dayNum = dayDate.getDate();
        const suffix = dayNum === 1 || dayNum === 21 || dayNum === 31 ? 'st' :
          dayNum === 2 || dayNum === 22 ? 'nd' :
            dayNum === 3 || dayNum === 23 ? 'rd' : 'th';
        const formattedDate = `${dayDate.toLocaleString('en-US', { month: 'long' })} ${dayNum}${suffix}, ${dayDate.getFullYear()}`;

        // In calendar mode, days outside the target year are invisible placeholders (like GitHub)
        const isOutsideYear = !isLastYear && dayDate.getFullYear() !== heatmapYear;

        let count = 0;
        let level: 0 | 1 | 2 | 3 | 4 = 0;

        if (!isOutsideYear) {
          // Dynamic tracking: count real solved problems for this date
          const realSolved = problems.filter(
            p => p.status === 'solved' && p.lastSolvedAt && p.lastSolvedAt.startsWith(dateStr)
          ).length;

          count = realSolved;
          level = realSolved === 0 ? 0 : realSolved === 1 ? 1 : realSolved <= 3 ? 2 : realSolved <= 5 ? 3 : 4;
        }

        totalYearSolves += count;

        days.push({
          dateStr,
          formattedDate,
          dayOfWeek: d,
          count,
          level,
          invisible: isOutsideYear
        });
      }

      weeks.push({
        weekIndex: w,
        days
      });
    }

    return { weeks, totalYearSolves, monthLabels };
  }, [heatmapYear, problems]);

  return (
    <div className="space-y-6">
      {/* Top Banner: Academic Bridge Context */}
      <div className="card-chai p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-500/10 border border-orange-500/20 text-orange-400">
            <Clock className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <span className="text-xs font-semibold tracking-wide uppercase text-orange-400">
                Phase 1: Academic Bridge (Days 1–14)
              </span>
              <span className="rounded-full bg-white/[0.06] border border-white/[0.08] px-2 py-0.5 text-[10px] font-mono text-zinc-400">
                3h Quota Limit
              </span>
            </div>
            <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
              Clear lab practicals and viva voce first while maintaining your 2 DSA solves/day baseline.
            </p>
          </div>
        </div>

        <button
          onClick={onNavigateToSheets}
          className="flex items-center gap-1.5 self-end sm:self-center text-xs font-medium text-orange-400 hover:text-orange-300 transition-colors"
        >
          <span>Open Full Curriculum</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Main Bento Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Bento 1: Today's Focus List (7 cols) */}
        <div className="card-chai p-5 sm:p-6 lg:col-span-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-3.5">
              <div className="flex items-center gap-2.5">
                <div className="h-2 w-2 rounded-full bg-orange-500 animate-pulse" />
                <h3 className="text-sm font-bold tracking-tight text-white">
                  Today's Focus List
                </h3>
              </div>
              <span className="text-xs text-zinc-400 font-mono">
                {completedTasks} / {tasks.length} Completed
              </span>
            </div>

            <div className="mt-4 space-y-2.5 max-h-[290px] overflow-y-auto pr-1">
              {tasks.map(task => (
                <div
                  key={task.id}
                  className={`group flex items-start justify-between gap-3.5 rounded-xl border p-3.5 transition-all ${task.completed
                    ? 'border-white/[0.04] bg-white/[0.01] text-zinc-500'
                    : 'border-white/[0.08] bg-[#18181c] text-zinc-200 hover:border-white/[0.16]'
                    }`}
                >
                  <button
                    onClick={() => toggleTask(task.id)}
                    className="mt-0.5 shrink-0 text-zinc-400 hover:text-orange-400 transition-colors"
                  >
                    {task.completed ? (
                      <CheckCircle2 className="h-4 w-4 text-orange-400" />
                    ) : (
                      <Circle className="h-4 w-4 text-zinc-600" />
                    )}
                  </button>

                  <div className="flex-1 min-w-0">
                    <p className={`text-xs font-medium leading-relaxed ${task.completed ? 'line-through text-zinc-500' : 'text-zinc-200'}`}>
                      {task.title}
                    </p>
                    <div className="mt-1.5 flex items-center gap-2">
                      <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded-md ${task.category === 'academic_bridge'
                        ? 'bg-amber-500/10 text-amber-300 border border-amber-500/20'
                        : 'bg-orange-500/10 text-orange-300 border border-orange-500/20'
                        }`}>
                        {task.category === 'academic_bridge' ? 'Academic Lab/Viva' : 'DSA Quota'}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => deleteTask(task.id)}
                    className="opacity-0 group-hover:opacity-100 text-zinc-600 hover:text-rose-400 transition-all p-1"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Add Task Form */}
          <form onSubmit={handleAddTask} className="mt-4 pt-3.5 border-t border-white/[0.06] flex items-center gap-2.5">
            <input
              type="text"
              value={newTaskTitle}
              onChange={e => setNewTaskTitle(e.target.value)}
              placeholder="Add ad-hoc task or problem..."
              className="flex-1 rounded-lg border border-white/[0.08] bg-[#18181c] px-3.5 py-2 text-xs text-zinc-200 placeholder-zinc-500 focus:border-orange-500/40 focus:outline-hidden transition-colors"
            />
            <select
              value={newTaskCategory}
              onChange={e => setNewTaskCategory(e.target.value as DailyTask['category'])}
              className="rounded-lg border border-white/[0.08] bg-[#18181c] px-3 py-2 text-xs font-mono text-zinc-400 focus:outline-hidden"
            >
              <option value="dsa_quota">DSA</option>
              <option value="academic_bridge">Lab/Viva</option>
              <option value="core_cs">Core CS</option>
            </select>
            <button
              type="submit"
              className="flex items-center gap-1.5 rounded-lg bg-[#24242c] hover:bg-orange-500 hover:text-white px-3.5 py-2 text-xs font-medium text-zinc-200 transition-all shadow-xs"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add</span>
            </button>
          </form>
        </div>

        {/* Bento 2: Deadlines & Live Opportunity Radar (5 cols) */}
        <div className="card-chai p-5 sm:p-6 lg:col-span-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-3.5">
              <div className="flex items-center gap-2.5">
                <Calendar className="h-4 w-4 text-orange-400" />
                <h3 className="text-sm font-bold tracking-tight text-white">
                  Critical Deadlines & Radar
                </h3>
              </div>
              {onNavigateToLaunchpad && (
                <button
                  onClick={onNavigateToLaunchpad}
                  className="flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-orange-400 hover:text-orange-300 hover:bg-orange-500/10 transition-colors"
                  title="Manage custom deadlines and workshop hours in Launchpad"
                >
                  <Rocket className="h-3.5 w-3.5" />
                  <span>Manage Schedule ({opportunities.filter(o => o.stage !== 'completed').length})</span>
                  <ArrowRight className="h-3 w-3" />
                </button>
              )}
            </div>

            <div className="mt-4 space-y-3">
              {opportunities.filter(o => o.stage !== 'completed').slice(0, 3).map(opp => {
                const today = new Date().toISOString().split('T')[0];
                const daysLeft = Math.round((new Date(opp.deadlineDate).getTime() - new Date(today).getTime()) / 86400000);
                const isUrgent = daysLeft >= 0 && daysLeft <= 3;
                const isSoon = daysLeft > 3 && daysLeft <= 7;

                return (
                  <div
                    key={opp.id}
                    onClick={onNavigateToLaunchpad}
                    className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-[#18181c] p-3.5 hover:border-white/[0.14] transition-all cursor-pointer group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className={`h-2 w-2 shrink-0 rounded-full ${isUrgent ? 'bg-rose-400 animate-pulse' : isSoon ? 'bg-amber-400' : 'bg-orange-400'
                        }`} />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <h4 className="text-xs font-medium text-zinc-200 leading-snug truncate group-hover:text-white transition-colors">
                            {opp.title}
                          </h4>
                          <span className="text-[10px] font-mono text-zinc-500 capitalize">
                            • {opp.platform}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 text-[11px] font-mono text-zinc-500 truncate flex-wrap mt-0.5">
                          <span>{opp.deadlineLabel || opp.stageLabel || 'Milestone'}: {opp.deadlineDate}</span>
                          {opp.deadlineTime && <span className="text-orange-400/90 font-medium">@{opp.deadlineTime}</span>}
                          {opp.eventTimingLabel && (
                            <span className="text-amber-400/90 font-medium">
                              • ⏰ {opp.eventTimingLabel}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <span className={`shrink-0 rounded-lg px-2.5 py-1 text-xs font-mono font-medium ${isUrgent
                      ? 'border border-rose-500/30 bg-rose-500/10 text-rose-300'
                      : isSoon
                        ? 'border border-amber-500/30 bg-amber-500/10 text-amber-300'
                        : 'border border-white/[0.08] bg-white/[0.02] text-zinc-300'
                      }`}>
                      {daysLeft < 0 ? 'Closed' : daysLeft === 0 ? 'Due Today!' : `In ${daysLeft}d`}
                    </span>
                  </div>
                );
              })}

              {opportunities.filter(o => o.stage !== 'completed').length === 0 && deadlines.map(deadline => {
                const isUrgent = (deadline.daysLeft || 99) <= 7;
                const isTarget = deadline.type === 'target';

                return (
                  <div
                    key={deadline.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-[#18181c] p-3.5 hover:border-white/[0.14] transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`h-2 w-2 rounded-full ${isTarget ? 'bg-orange-400' : isUrgent ? 'bg-rose-400' : 'bg-amber-400'
                        }`} />
                      <div>
                        <h4 className="text-xs font-medium text-zinc-200 leading-snug">
                          {deadline.title}
                        </h4>
                        <span className="text-[11px] font-mono text-zinc-500">
                          Target: {deadline.date}
                        </span>
                      </div>
                    </div>

                    <span className={`shrink-0 rounded-lg px-2.5 py-1 text-xs font-mono font-medium ${isTarget
                      ? 'border border-orange-500/30 bg-orange-500/10 text-orange-300'
                      : isUrgent
                        ? 'border border-rose-500/30 bg-rose-500/10 text-rose-300'
                        : 'border border-amber-500/30 bg-amber-500/10 text-amber-300'
                      }`}>
                      {deadline.badge}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-4 pt-3.5 border-t border-white/[0.06] text-xs text-zinc-500 flex items-center justify-between">
            <span>{opportunities.filter(o => o.stage !== 'completed').length} Active Applications Tracked</span>
            <button
              onClick={onNavigateToLaunchpad}
              className="font-mono text-orange-400 font-medium hover:underline"
            >
              Manage All ➔
            </button>
          </div>
        </div>

        {/* Bento 3: Progress Radar & Dials (Full Width: 12 cols) */}
        <div className="card-chai p-5 sm:p-6 lg:col-span-12">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-white/[0.06] pb-3.5">
            <div className="flex items-center gap-2.5">
              <TrendingUp className="h-4 w-4 text-orange-400" />
              <h3 className="text-sm font-bold tracking-tight text-white">
                Curriculum Progress & 90-Day Trajectory
              </h3>
            </div>
            <div className="text-xs text-zinc-500 font-mono">
              Curated LeetCode • Top 50 • Verified Solutions
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            {/* Total Solved Donut Dial */}
            <div className="flex items-center gap-5 border-b md:border-b-0 md:border-r border-white/[0.06] pb-5 md:pb-0 pr-0 md:pr-6">
              <div className="relative flex h-24 w-24 shrink-0 items-center justify-center">
                <svg className="h-full w-full -rotate-90" viewBox="0 0 36 36">
                  {/* Background Circle */}
                  <path
                    className="text-zinc-800/80"
                    strokeWidth="3.2"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  {/* Progress Circle */}
                  <path
                    className="text-orange-500 transition-all duration-700 ease-out"
                    strokeDasharray={`${solvedPercentage}, 100`}
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <div className="absolute flex flex-col items-center justify-center text-center">
                  <span className="font-mono text-lg font-bold text-white">{metrics.solvedCount}</span>
                  <span className="text-[10px] font-mono text-zinc-500">/ {metrics.totalProblems}</span>
                </div>
              </div>

              <div>
                <span className="text-xs text-zinc-500">Total Solved</span>
                <h4 className="text-2xl font-bold text-white mt-0.5">{solvedPercentage}%</h4>
                <p className="text-xs text-zinc-500 mt-1">
                  {metrics.revisitCount} in Revision Queue
                </p>
              </div>
            </div>

            {/* Difficulty Breakdown */}
            <div className="space-y-3 border-b md:border-b-0 md:border-r border-white/[0.06] pb-5 md:pb-0 pr-0 md:pr-6">
              {/* Easy */}
              <div>
                <div className="flex justify-between text-xs mb-1.5 font-medium">
                  <span className="text-zinc-300">Easy</span>
                  <span className="text-zinc-500 font-mono">{metrics.easySolved} / {metrics.totalEasy}</span>
                </div>
                <div className="h-1.5 w-full bg-zinc-800/80 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-400 rounded-full transition-all duration-500"
                    style={{ width: `${(metrics.easySolved / Math.max(1, metrics.totalEasy)) * 100}%` }}
                  />
                </div>
              </div>

              {/* Medium */}
              <div>
                <div className="flex justify-between text-xs mb-1.5 font-medium">
                  <span className="text-zinc-300">Medium (OA Benchmark)</span>
                  <span className="text-zinc-500 font-mono">{metrics.medSolved} / {metrics.totalMed}</span>
                </div>
                <div className="h-1.5 w-full bg-zinc-800/80 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-orange-500 to-amber-500 rounded-full transition-all duration-500"
                    style={{ width: `${(metrics.medSolved / Math.max(1, metrics.totalMed)) * 100}%` }}
                  />
                </div>
              </div>

              {/* Hard */}
              <div>
                <div className="flex justify-between text-xs mb-1.5 font-medium">
                  <span className="text-zinc-300">Hard (Differentiator)</span>
                  <span className="text-zinc-500 font-mono">{metrics.hardSolved} / {metrics.totalHard}</span>
                </div>
                <div className="h-1.5 w-full bg-zinc-800/80 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-rose-400 rounded-full transition-all duration-500"
                    style={{ width: `${(metrics.hardSolved / Math.max(1, metrics.totalHard)) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            {/* 90-Day Pace Metric */}
            <div className="flex flex-col justify-center">
              <span className="text-xs text-zinc-500">Trajectory vs 90-Day Plan</span>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-2xl font-bold font-mono text-orange-400">
                  {metrics.solvedCount === 0 ? '0' : metrics.paceDelta >= 0 ? `+${metrics.paceDelta}` : metrics.paceDelta} Solves
                </span>
                <span className="text-xs font-mono text-zinc-400">
                  {metrics.solvedCount === 0 ? 'Day 1 Baseline' : metrics.paceDelta >= 0 ? 'Ahead of Pace' : 'Behind Target'}
                </span>
              </div>
              <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                Phase 1 Target: 2.0/day baseline. Escalating to 3.2/day on Day 14.
              </p>
            </div>
          </div>
        </div>

        {/* Bento 4: Revision Radar Preview (6 cols) */}
        <div className="card-chai p-5 sm:p-6 lg:col-span-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-3.5">
              <div className="flex items-center gap-2.5">
                <AlertCircle className="h-4 w-4 text-orange-400" />
                <h3 className="text-sm font-bold tracking-tight text-white">
                  Revision Radar (Due Now)
                </h3>
              </div>
              <button
                onClick={onNavigateToRevision}
                className="text-xs font-medium text-orange-400 hover:text-orange-300 transition-colors"
              >
                View Queue ({dueRevisions.length})
              </button>
            </div>

            <div className="mt-4 space-y-2.5">
              {dueRevisions.slice(0, 3).map(rev => (
                <div
                  key={rev.id}
                  className="flex items-center justify-between gap-3.5 rounded-xl border border-white/[0.06] bg-[#18181c] p-3.5 hover:border-white/[0.14] transition-colors"
                >
                  <div>
                    <h4 className="text-xs font-medium text-zinc-200">{rev.problemTitle}</h4>
                    <div className="mt-1.5 flex items-center gap-2 text-[11px] text-zinc-500">
                      <div className="flex items-center gap-1.5">
                        <span className={`h-1.5 w-1.5 rounded-full ${rev.difficulty === 'Easy'
                          ? 'bg-emerald-400'
                          : rev.difficulty === 'Medium'
                            ? 'bg-amber-400'
                            : 'bg-rose-400'
                          }`} />
                        <span className="text-zinc-300 font-medium">
                          {rev.difficulty}
                        </span>
                      </div>
                      <span>•</span>
                      <span className="font-mono">Stage {rev.stage}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => retestRevision(rev.id)}
                    className="flex items-center gap-1.5 rounded-lg bg-[#24242c] hover:bg-orange-500 hover:text-white px-3 py-1.5 text-xs font-medium text-zinc-300 transition-all shadow-xs"
                  >
                    <Check className="h-3 w-3" />
                    <span>Retested</span>
                  </button>
                </div>
              ))}

              {dueRevisions.length === 0 && (
                <div className="rounded-xl border border-dashed border-white/[0.08] p-8 text-center text-xs text-zinc-500">
                  All caught up! No problems due for spaced re-test today.
                </div>
              )}
            </div>
          </div>

          <div className="mt-4 pt-3.5 border-t border-white/[0.06] text-xs text-zinc-500 leading-relaxed">
            Spaced repetition locks problem intuition and tricky state transitions into long-term memory.
          </div>
        </div>

        {/* Bento 5: Full Year Activity Contribution Graph (6 cols - exact GitHub style) */}
        <div className="card-chai p-5 sm:p-6 lg:col-span-6 flex flex-col justify-between relative">
          <div>
            {/* Top stats bar: "X problems solved in the last year" and Year buttons */}
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-3.5">
              <div>
                <h3 className="text-sm font-semibold tracking-tight text-white">
                  <span className="font-bold text-white">{heatmapData.totalYearSolves} problems solved</span> {heatmapYear === 2026 ? 'in the last year' : `in ${heatmapYear}`}
                </h3>
              </div>
              <div className="flex items-center gap-1.5">
                {[2026, 2025].map((yr) => (
                  <button
                    key={yr}
                    onClick={() => setHeatmapYear(yr)}
                    className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${heatmapYear === yr
                      ? 'bg-[#1f6feb] text-white font-semibold shadow-xs'
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.04]'
                      }`}
                  >
                    {yr}
                  </button>
                ))}
              </div>
            </div>

            {/* GitHub-style Contribution Graph with Vector SVG (Zero Scroll & Pixel-Perfect Alignment) */}
            <div className="mt-4 rounded-xl border border-white/[0.08] bg-[#121215]/90 p-3.5 sm:p-4 w-full overflow-hidden">
              <svg
                viewBox="0 0 720 112"
                className="w-full h-auto overflow-visible select-none"
              >
                {/* Month labels anchored over exact column positions */}
                {heatmapData.monthLabels.map((item) => (
                  <text
                    key={item.label + item.col}
                    x={28 + item.col * 13}
                    y="11"
                    className="fill-zinc-400 text-[10px] font-mono select-none"
                  >
                    {item.label}
                  </text>
                ))}

                {/* Day labels (Mon, Wed, Fri only - locked mathematically to rows 1, 3, 5) */}
                <text x="22" y="41" textAnchor="end" className="fill-zinc-400 text-[9px] font-mono select-none">
                  Mon
                </text>
                <text x="22" y="67" textAnchor="end" className="fill-zinc-400 text-[9px] font-mono select-none">
                  Wed
                </text>
                <text x="22" y="93" textAnchor="end" className="fill-zinc-400 text-[9px] font-mono select-none">
                  Fri
                </text>

                {/* 52/53 columns of 7 day cells */}
                {heatmapData.weeks.map((week) =>
                  week.days.map((day) => {
                    if (day.invisible) return null;

                    const x = 28 + week.weekIndex * 13;
                    const y = 20 + day.dayOfWeek * 13;

                    // Authentic GitHub dark green contribution palette
                    let fill = '#161b22';
                    let stroke = 'rgba(255, 255, 255, 0.05)';
                    if (day.level === 1) {
                      fill = '#0e4429';
                      stroke = 'rgba(57, 211, 83, 0.2)';
                    } else if (day.level === 2) {
                      fill = '#006d32';
                      stroke = 'rgba(57, 211, 83, 0.4)';
                    } else if (day.level === 3) {
                      fill = '#26a641';
                      stroke = 'rgba(57, 211, 83, 0.7)';
                    } else if (day.level === 4) {
                      fill = '#39d353';
                      stroke = '#a2f0b5';
                    }

                    const tooltipText = day.count > 0
                      ? `${day.count} ${day.count === 1 ? 'problem' : 'problems'} solved on ${day.formattedDate}`
                      : `No problems solved on ${day.formattedDate}`;

                    return (
                      <rect
                        key={day.dateStr}
                        x={x}
                        y={y}
                        width="10"
                        height="10"
                        rx="2"
                        ry="2"
                        fill={fill}
                        stroke={stroke}
                        strokeWidth="1"
                        className="cursor-pointer transition-colors duration-150 hover:stroke-white hover:stroke-[1.5px]"
                        onMouseEnter={(e) => {
                          const rect = e.currentTarget.getBoundingClientRect();
                          setHoveredCell({
                            text: tooltipText,
                            x: rect.left + rect.width / 2,
                            y: rect.top - 8
                          });
                        }}
                        onMouseLeave={() => setHoveredCell(null)}
                      />
                    );
                  })
                )}
              </svg>

              {/* GitHub-style bottom legend inside bordered box */}
              <div className="mt-3.5 flex items-center justify-between text-[11px] font-mono text-zinc-500 pt-3 border-t border-white/[0.06]">
                <span className="text-zinc-500 hover:text-zinc-300 transition-colors cursor-pointer text-[10px]">
                  Learn how we count contributions
                </span>
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] text-zinc-500 mr-0.5">Less</span>
                  <div className="h-2.5 w-2.5 rounded-[2px] bg-[#161b22] border border-white/[0.05]" title="0 solves" />
                  <div className="h-2.5 w-2.5 rounded-[2px] bg-[#0e4429] border border-[#26a641]/25" title="1 solve" />
                  <div className="h-2.5 w-2.5 rounded-[2px] bg-[#006d32] border border-[#26a641]/45" title="2-3 solves" />
                  <div className="h-2.5 w-2.5 rounded-[2px] bg-[#26a641] border border-[#39d353]/75" title="4-5 solves" />
                  <div className="h-2.5 w-2.5 rounded-[2px] bg-[#39d353] border border-[#a2f0b5]" title="6+ solves" />
                  <span className="text-[10px] text-zinc-500 ml-0.5">More</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3.5 border-t border-white/[0.06] text-xs text-zinc-400 font-mono flex items-center justify-between">
            <span>{heatmapYear === 2026 ? 'Rolling 52-week activity' : 'Full 2025 calendar archive'}</span>
            <span className="text-orange-400 font-medium">{stats.streak}d Active Streak</span>
          </div>

          {/* Floating GitHub Tooltip Popover */}
          {hoveredCell && (
            <div
              style={{
                position: 'fixed',
                left: `${hoveredCell.x}px`,
                top: `${hoveredCell.y}px`,
                transform: 'translate(-50%, -100%)',
                zIndex: 9999
              }}
              className="pointer-events-none rounded-md bg-[#24242c] px-2.5 py-1 text-[11px] font-medium text-white shadow-xl border border-white/[0.12] whitespace-nowrap"
            >
              {hoveredCell.text}
              <div
                className="absolute left-1/2 -bottom-1 -translate-x-1/2 border-4 border-transparent border-t-[#24242c]"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
