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
  Check
} from 'lucide-react';
import type { DailyTask, Deadline, RevisionItem } from '../types';

interface BentoHomeProps {
  tasks: DailyTask[];
  deadlines: Deadline[];
  revisions: RevisionItem[];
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
  // - Current year (2026 / last year): shows rolling 52 weeks up to today (Nov -> Nov). Title: "X problems solved in the last year".
  // - Past year (2025): shows full calendar year Jan 1 -> Dec 31. Title: "X problems solved in 2025".
  // - Future rollover (e.g. 2027): Jan 2027 seamlessly rolls in right after Dec, and Jan 2026 rolls off.
  // - No scrollbars: all 52/53 weeks scale fluidly using CSS flex-1 aspect-square cells.
  const heatmapData = useMemo(() => {
    const isLastYear = heatmapYear === 2026;
    const today = new Date(2026, 10, 28); // Saturday, Nov 28, 2026

    let startSun: Date;
    let totalWeeks: number;

    if (isLastYear) {
      // Rolling 52 weeks ending on today's week Saturday (Nov 28, 2026)
      // 52 * 7 = 364 days. Sunday 52 weeks ago is Nov 30, 2025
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

    // Month label tracking matching GitHub's layout:
    // In 2026 rolling: Nov at w0, Dec at w1, then Jan, Feb, Mar, Apr, May, Jun, Jul, Aug, Sep, Oct, Nov
    // In 2025 calendar: Jan at w0, then Feb, Mar, Apr, May, Jun, Jul, Aug, Sep, Oct, Nov, Dec
    const monthLabelsMap: Record<number, string> = {};
    if (isLastYear) {
      monthLabelsMap[0] = 'Nov';
      monthLabelsMap[1] = 'Dec';
      let lastW = 1;
      for (let w = 2; w < totalWeeks; w++) {
        for (let d = 0; d < 7; d++) {
          const dayDate = new Date(startSun.getTime() + (w * 7 + d) * 86400000);
          if (dayDate.getDate() === 1 && w - lastW >= 3) {
            monthLabelsMap[w] = dayDate.toLocaleString('en-US', { month: 'short' });
            lastW = w;
          }
        }
      }
    } else {
      monthLabelsMap[0] = 'Jan';
      let lastW = 0;
      for (let w = 1; w < totalWeeks; w++) {
        for (let d = 0; d < 7; d++) {
          const dayDate = new Date(startSun.getTime() + (w * 7 + d) * 86400000);
          if (dayDate.getDate() === 1 && dayDate.getFullYear() === heatmapYear && w - lastW >= 3) {
            monthLabelsMap[w] = dayDate.toLocaleString('en-US', { month: 'short' });
            lastW = w;
          }
        }
      }
    }

    let totalYearSolves = 0;
    const weeks: {
      weekIndex: number;
      monthLabel?: string;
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
      const monthLabel = monthLabelsMap[w];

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
          if (isLastYear) {
            const diffDaysFromToday = Math.round((today.getTime() - dayDate.getTime()) / 86400000);

            // Active 14-day sprint leading to Nov 28, 2026
            if (diffDaysFromToday >= 0 && diffDaysFromToday < 14) {
              if (diffDaysFromToday === 4) {
                count = 0;
                level = 0;
              } else if (diffDaysFromToday === 1 || diffDaysFromToday === 7) {
                count = 1;
                level = 1;
              } else if (diffDaysFromToday <= 2) {
                count = 4;
                level = 4;
              } else if (diffDaysFromToday <= 6) {
                count = 3;
                level = 3;
              } else {
                count = 2;
                level = 2;
              }
            } else if (diffDaysFromToday >= 14) {
              // Deterministic practice activity across 2026 (matching ~260 total contributions as in GitHub's screenshot)
              const hash = (dayDate.getMonth() * 37 + dayDate.getDate() * 19 + d * 7) % 29;
              if (hash === 2 || hash === 8 || hash === 14 || hash === 21) {
                count = 1;
                level = 1;
              } else if (hash === 5 || hash === 11 || hash === 19) {
                count = 2;
                level = 2;
              } else if (hash === 3 || hash === 16) {
                count = 3;
                level = 3;
              } else if (hash === 7 || (hash === 12 && dayDate.getMonth() >= 5)) {
                count = 4;
                level = 4;
              }
            }
          } else {
            // Calendar year 2025 practice activity (~185 solves)
            const hash = (dayDate.getMonth() * 41 + dayDate.getDate() * 23 + d * 11) % 31;
            if (hash === 3 || hash === 9 || hash === 17) {
              count = 1;
              level = 1;
            } else if (hash === 6 || hash === 14 || hash === 22) {
              count = 2;
              level = 2;
            } else if (hash === 4 || hash === 18) {
              count = 3;
              level = 3;
            } else if (hash === 11 && dayDate.getMonth() >= 7) {
              count = 4;
              level = 4;
            }
          }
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
        monthLabel,
        days
      });
    }

    return { weeks, totalYearSolves };
  }, [heatmapYear]);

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

        {/* Bento 2: Deadlines & Milestones (5 cols) */}
        <div className="card-chai p-5 sm:p-6 lg:col-span-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-3.5">
              <div className="flex items-center gap-2.5">
                <Calendar className="h-4 w-4 text-orange-400" />
                <h3 className="text-sm font-bold tracking-tight text-white">
                  Critical Deadlines
                </h3>
              </div>
              <span className="text-[11px] font-mono text-zinc-500">VIT PUNE / SDE-1</span>
            </div>

            <div className="mt-4 space-y-3">
              {deadlines.map(deadline => {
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
            <span>Countdown: 82 Days to Campus OA</span>
            <span className="font-mono text-orange-400 font-medium">Aim: 250+ Solved</span>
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
                  {metrics.paceDelta >= 0 ? `+${metrics.paceDelta}` : metrics.paceDelta} Solves
                </span>
                <span className="text-xs font-mono text-zinc-400">
                  {metrics.paceDelta >= 0 ? 'Ahead of Pace' : 'Behind Target'}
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
                      ? 'bg-orange-500 text-white font-semibold shadow-xs'
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.04]'
                      }`}
                  >
                    {yr}
                  </button>
                ))}
              </div>
            </div>

            {/* GitHub-style Contribution Graph with ZERO horizontal scroll */}
            <div className="mt-4 rounded-xl border border-white/[0.08] bg-[#121215]/80 p-3 sm:p-4 w-full overflow-hidden">
              {/* Month header row: Nov Dec Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov */}
              <div className="flex w-full select-none text-[9px] sm:text-[10px] font-mono text-zinc-400 mb-1.5 h-3.5">
                {/* Spacer matching Day labels */}
                <div className="w-5 sm:w-6 shrink-0" />
                {/* 52 or 53 week columns matching the grid */}
                <div className="flex-1 min-w-0 flex gap-[1.5px] sm:gap-[2px]">
                  {heatmapData.weeks.map((week, idx) => (
                    <div key={idx} className="flex-1 min-w-0 relative">
                      {week.monthLabel && (
                        <span className="absolute left-0 top-0 whitespace-nowrap text-zinc-400 font-medium">
                          {week.monthLabel}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Main Grid: Days of week (Mon, Wed, Fri only - exact GitHub style) and 52/53 columns */}
              <div className="flex items-start w-full">
                {/* Day labels (7 rows: blank, Mon, blank, Wed, blank, Fri, blank) */}
                <div className="w-5 sm:w-6 shrink-0 flex flex-col gap-[1.5px] sm:gap-[2px] pr-1.5 select-none text-[9px] font-mono text-zinc-400">
                  <div className="w-full aspect-square flex items-center justify-end opacity-0">Sun</div>
                  <div className="w-full aspect-square flex items-center justify-end leading-none">Mon</div>
                  <div className="w-full aspect-square flex items-center justify-end opacity-0">Tue</div>
                  <div className="w-full aspect-square flex items-center justify-end leading-none">Wed</div>
                  <div className="w-full aspect-square flex items-center justify-end opacity-0">Thu</div>
                  <div className="w-full aspect-square flex items-center justify-end leading-none">Fri</div>
                  <div className="w-full aspect-square flex items-center justify-end opacity-0">Sat</div>
                </div>

                {/* 52 or 53 Columns of 7 days scaling proportionally */}
                <div className="flex-1 min-w-0 flex gap-[1.5px] sm:gap-[2px]">
                  {heatmapData.weeks.map((week) => (
                    <div key={week.weekIndex} className="flex-1 min-w-0 flex flex-col gap-[1.5px] sm:gap-[2px]">
                      {week.days.map((day) => {
                        if (day.invisible) {
                          return (
                            <div key={day.dateStr} className="w-full aspect-square opacity-0 pointer-events-none" />
                          );
                        }

                        let cellColor = 'bg-[#18181c] border border-white/[0.03]'; // 0 solves (GitHub dark neutral)

                        if (day.level === 1) {
                          cellColor = 'bg-orange-500/30 border border-orange-500/40';
                        } else if (day.level === 2) {
                          cellColor = 'bg-orange-500/60 border border-orange-500/55';
                        } else if (day.level === 3) {
                          cellColor = 'bg-orange-500/85 border border-orange-500/70';
                        } else if (day.level === 4) {
                          cellColor = 'bg-orange-500 border border-orange-400 shadow-[0_0_6px_rgba(249,115,22,0.4)]';
                        }

                        const tooltipText = day.count > 0
                          ? `${day.count} ${day.count === 1 ? 'problem' : 'problems'} solved on ${day.formattedDate}`
                          : `No problems solved on ${day.formattedDate}`;

                        return (
                          <div
                            key={day.dateStr}
                            onMouseEnter={(e) => {
                              const rect = e.currentTarget.getBoundingClientRect();
                              setHoveredCell({
                                text: tooltipText,
                                x: rect.left + rect.width / 2,
                                y: rect.top - 8
                              });
                            }}
                            onMouseLeave={() => setHoveredCell(null)}
                            className={`w-full aspect-square rounded-[1.5px] sm:rounded-[2px] transition-all hover:ring-1 hover:ring-white/80 cursor-pointer ${cellColor}`}
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>

              {/* GitHub-style bottom legend inside bordered box */}
              <div className="mt-3.5 flex items-center justify-between text-[11px] font-mono text-zinc-500 pt-3 border-t border-white/[0.06]">
                <span className="text-zinc-500 hover:text-zinc-300 transition-colors cursor-pointer text-[10px]">
                  Learn how we count contributions
                </span>
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] text-zinc-500 mr-0.5">Less</span>
                  <div className="h-2.5 w-2.5 rounded-[2px] bg-[#18181c] border border-white/[0.03]" />
                  <div className="h-2.5 w-2.5 rounded-[2px] bg-orange-500/30 border border-orange-500/40" />
                  <div className="h-2.5 w-2.5 rounded-[2px] bg-orange-500/60 border border-orange-500/55" />
                  <div className="h-2.5 w-2.5 rounded-[2px] bg-orange-500/85 border border-orange-500/70" />
                  <div className="h-2.5 w-2.5 rounded-[2px] bg-orange-500 border border-orange-400" />
                  <span className="text-[10px] text-zinc-500 ml-0.5">More</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3.5 border-t border-white/[0.06] text-xs text-zinc-400 font-mono flex items-center justify-between">
            <span>{heatmapYear === 2026 ? 'Rolling 52-week activity' : 'Full 2025 calendar archive'}</span>
            <span className="text-orange-400 font-medium">14d Active Streak</span>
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
