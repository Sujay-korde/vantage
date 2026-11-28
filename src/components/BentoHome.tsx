import React, { useState } from 'react';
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
  Flame,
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

  // Generate mock 90-day heatmap data (representing active sprint)
  const heatmapCells = Array.from({ length: 84 }).map((_, i) => {
    // Current day is ~day 14
    if (i < 14) {
      if (i === 4) return 0; // one rest day
      if (i > 10) return 3; // recent intense days
      return 2;
    }
    return -1; // future days
  });

  return (
    <div className="space-y-6">
      {/* Top Banner: Academic Bridge Context */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 rounded-xl border border-zinc-800/90 bg-zinc-900/40 p-4 backdrop-blur-xs">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-amber-800/40 bg-amber-950/20 text-amber-400">
            <Clock className="h-4 w-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-amber-400">
                Phase 1: Academic Bridge (Days 1–14)
              </span>
              <span className="rounded-full bg-zinc-800 px-2 py-0.5 text-[10px] font-mono text-zinc-400">
                3h Quota Limit
              </span>
            </div>
            <p className="text-xs text-zinc-400 mt-0.5">
              Clear lab practicals and viva voce first while maintaining your 2 DSA solves/day baseline.
            </p>
          </div>
        </div>

        <button
          onClick={onNavigateToSheets}
          className="flex items-center gap-1.5 self-end sm:self-center text-xs font-mono font-medium text-emerald-400 hover:text-emerald-300 transition-colors"
        >
          <span>Open Full Curriculum</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Main Bento Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Bento 1: Today's Focus List (7 cols) */}
        <div className="rounded-xl border border-zinc-800/80 bg-[#121215] p-5 shadow-xs lg:col-span-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-zinc-800/80 pb-3">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <h3 className="font-mono text-sm font-semibold tracking-tight text-zinc-200">
                  TODAY'S FOCUS LIST
                </h3>
              </div>
              <span className="text-xs font-mono text-zinc-400">
                {completedTasks} / {tasks.length} Completed
              </span>
            </div>

            <div className="mt-4 space-y-2.5 max-h-[290px] overflow-y-auto pr-1">
              {tasks.map(task => (
                <div
                  key={task.id}
                  className={`group flex items-start justify-between gap-3 rounded-lg border p-3 transition-all ${
                    task.completed
                      ? 'border-zinc-800/40 bg-zinc-900/20 text-zinc-500'
                      : 'border-zinc-800 bg-zinc-900/60 text-zinc-200 hover:border-zinc-700'
                  }`}
                >
                  <button
                    onClick={() => toggleTask(task.id)}
                    className="mt-0.5 shrink-0 text-zinc-400 hover:text-emerald-400 transition-colors"
                  >
                    {task.completed ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                    ) : (
                      <Circle className="h-4 w-4 text-zinc-600" />
                    )}
                  </button>

                  <div className="flex-1 min-w-0">
                    <p className={`text-xs font-medium leading-relaxed ${task.completed ? 'line-through text-zinc-500' : 'text-zinc-200'}`}>
                      {task.title}
                    </p>
                    <div className="mt-1 flex items-center gap-2">
                      <span className={`text-[10px] font-mono uppercase px-1.5 py-0.5 rounded ${
                        task.category === 'academic_bridge'
                          ? 'bg-amber-950/40 text-amber-400 border border-amber-900/30'
                          : 'bg-emerald-950/40 text-emerald-400 border border-emerald-900/30'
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
          <form onSubmit={handleAddTask} className="mt-4 pt-3 border-t border-zinc-800/80 flex items-center gap-2">
            <input
              type="text"
              value={newTaskTitle}
              onChange={e => setNewTaskTitle(e.target.value)}
              placeholder="Add ad-hoc task or problem..."
              className="flex-1 rounded-md border border-zinc-800 bg-zinc-900/70 px-3 py-1.5 text-xs text-zinc-200 placeholder-zinc-500 focus:border-zinc-600 focus:outline-hidden"
            />
            <select
              value={newTaskCategory}
              onChange={e => setNewTaskCategory(e.target.value as DailyTask['category'])}
              className="rounded-md border border-zinc-800 bg-zinc-900/70 px-2 py-1.5 text-xs font-mono text-zinc-400 focus:outline-hidden"
            >
              <option value="dsa_quota">DSA</option>
              <option value="academic_bridge">Lab/Viva</option>
              <option value="core_cs">Core CS</option>
            </select>
            <button
              type="submit"
              className="flex items-center gap-1 rounded-md bg-zinc-800 hover:bg-zinc-700 px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add</span>
            </button>
          </form>
        </div>

        {/* Bento 2: Deadlines & Milestones (5 cols) */}
        <div className="rounded-xl border border-zinc-800/80 bg-[#121215] p-5 shadow-xs lg:col-span-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-zinc-800/80 pb-3">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-zinc-400" />
                <h3 className="font-mono text-sm font-semibold tracking-tight text-zinc-200">
                  CRITICAL DEADLINES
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
                    className="flex items-center justify-between gap-3 rounded-lg border border-zinc-800/70 bg-zinc-900/40 p-3 hover:border-zinc-700 transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className={`h-2 w-2 rounded-full ${
                        isTarget ? 'bg-purple-500' : isUrgent ? 'bg-rose-500' : 'bg-amber-500'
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

                    <span className={`shrink-0 rounded-md px-2 py-0.5 text-xs font-mono font-semibold ${
                      isTarget 
                        ? 'border border-purple-800/50 bg-purple-950/40 text-purple-300'
                        : isUrgent
                        ? 'border border-rose-800/50 bg-rose-950/40 text-rose-300'
                        : 'border border-amber-800/50 bg-amber-950/40 text-amber-300'
                    }`}>
                      {deadline.badge}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-zinc-800/80 text-[11px] text-zinc-500 flex items-center justify-between">
            <span>Countdown: 82 Days to Campus OA</span>
            <span className="font-mono text-emerald-400">Aim: 250+ Solved</span>
          </div>
        </div>

        {/* Bento 3: Progress Radar & Dials (Full Width: 12 cols) */}
        <div className="rounded-xl border border-zinc-800/80 bg-[#121215] p-5 shadow-xs lg:col-span-12">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-zinc-800/80 pb-3">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-emerald-400" />
              <h3 className="font-mono text-sm font-semibold tracking-tight text-zinc-200">
                CURRICULUM PROGRESS & 90-DAY TRAJECTORY
              </h3>
            </div>
            <div className="text-xs font-mono text-zinc-400">
              takeUforward A-Z • LeetCode 150 • Mazhar C++
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            {/* Total Solved Donut Dial */}
            <div className="flex items-center gap-5 border-b md:border-b-0 md:border-r border-zinc-800/70 pb-4 md:pb-0 pr-0 md:pr-4">
              <div className="relative flex h-24 w-24 shrink-0 items-center justify-center">
                <svg className="h-full w-full -rotate-90" viewBox="0 0 36 36">
                  {/* Background Circle */}
                  <path
                    className="text-zinc-800"
                    strokeWidth="3.2"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  {/* Progress Circle */}
                  <path
                    className="text-emerald-500 transition-all duration-700 ease-out"
                    strokeDasharray={`${solvedPercentage}, 100`}
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <div className="absolute flex flex-col items-center justify-center text-center">
                  <span className="font-mono text-lg font-bold text-zinc-100">{metrics.solvedCount}</span>
                  <span className="text-[10px] font-mono text-zinc-500">/ {metrics.totalProblems}</span>
                </div>
              </div>

              <div>
                <span className="text-xs font-mono text-zinc-400">Total Solved</span>
                <h4 className="text-xl font-bold font-mono text-zinc-100">{solvedPercentage}%</h4>
                <p className="text-[11px] text-zinc-500 mt-1">
                  {metrics.revisitCount} in Revision Queue
                </p>
              </div>
            </div>

            {/* Difficulty Breakdown */}
            <div className="space-y-2.5 border-b md:border-b-0 md:border-r border-zinc-800/70 pb-4 md:pb-0 pr-0 md:pr-4">
              {/* Easy */}
              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-emerald-400">Easy</span>
                  <span className="text-zinc-400">{metrics.easySolved} / {metrics.totalEasy}</span>
                </div>
                <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                    style={{ width: `${(metrics.easySolved / Math.max(1, metrics.totalEasy)) * 100}%` }}
                  />
                </div>
              </div>

              {/* Medium */}
              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-amber-400">Medium (OA Benchmark)</span>
                  <span className="text-zinc-400">{metrics.medSolved} / {metrics.totalMed}</span>
                </div>
                <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-amber-500 rounded-full transition-all duration-500"
                    style={{ width: `${(metrics.medSolved / Math.max(1, metrics.totalMed)) * 100}%` }}
                  />
                </div>
              </div>

              {/* Hard */}
              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-rose-400">Hard (Differentiator)</span>
                  <span className="text-zinc-400">{metrics.hardSolved} / {metrics.totalHard}</span>
                </div>
                <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-rose-500 rounded-full transition-all duration-500"
                    style={{ width: `${(metrics.hardSolved / Math.max(1, metrics.totalHard)) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            {/* 90-Day Pace Metric */}
            <div className="flex flex-col justify-center">
              <span className="text-xs font-mono text-zinc-400">Trajectory vs 90-Day Plan</span>
              <div className="mt-1 flex items-baseline gap-2">
                <span className={`text-2xl font-bold font-mono ${metrics.paceDelta >= 0 ? 'text-emerald-400' : 'text-amber-400'}`}>
                  {metrics.paceDelta >= 0 ? `+${metrics.paceDelta}` : metrics.paceDelta} Solves
                </span>
                <span className="text-xs font-mono text-zinc-500">
                  {metrics.paceDelta >= 0 ? 'Ahead of Pace 🟢' : 'Behind Target ⚠️'}
                </span>
              </div>
              <p className="text-[11px] text-zinc-400 mt-2">
                Phase 1 Target: 2.0/day. Switching to 3.2/day on Day 14.
              </p>
            </div>
          </div>
        </div>

        {/* Bento 4: Revision Radar Preview (6 cols) */}
        <div className="rounded-xl border border-zinc-800/80 bg-[#121215] p-5 shadow-xs lg:col-span-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-zinc-800/80 pb-3">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4 text-amber-400" />
                <h3 className="font-mono text-sm font-semibold tracking-tight text-zinc-200">
                  REVISION RADAR (DUE NOW)
                </h3>
              </div>
              <button
                onClick={onNavigateToRevision}
                className="text-xs font-mono text-emerald-400 hover:text-emerald-300"
              >
                View Queue ({dueRevisions.length})
              </button>
            </div>

            <div className="mt-4 space-y-2.5">
              {dueRevisions.slice(0, 3).map(rev => (
                <div
                  key={rev.id}
                  className="flex items-center justify-between gap-3 rounded-lg border border-zinc-800/80 bg-zinc-900/40 p-3 hover:border-zinc-700 transition-colors"
                >
                  <div>
                    <h4 className="text-xs font-medium text-zinc-200">{rev.problemTitle}</h4>
                    <div className="mt-1 flex items-center gap-2 text-[10px] font-mono">
                      <div className="flex items-center gap-1.5">
                        <span className={`h-1.5 w-1.5 rounded-full ${
                          rev.difficulty === 'Easy'
                            ? 'bg-emerald-400'
                            : rev.difficulty === 'Medium'
                            ? 'bg-amber-400'
                            : 'bg-rose-500'
                        }`} />
                        <span className={
                          rev.difficulty === 'Easy' ? 'text-emerald-400' :
                          rev.difficulty === 'Medium' ? 'text-amber-400' : 'text-rose-400'
                        }>
                          {rev.difficulty}
                        </span>
                      </div>
                      <span className="text-zinc-600">•</span>
                      <span className="text-zinc-500">Stage {rev.stage}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => retestRevision(rev.id)}
                    className="flex items-center gap-1 rounded bg-zinc-800 hover:bg-emerald-950/60 hover:text-emerald-300 border border-zinc-700 px-2.5 py-1 text-xs font-mono text-zinc-300 transition-colors"
                  >
                    <Check className="h-3 w-3" />
                    <span>Retested</span>
                  </button>
                </div>
              ))}

              {dueRevisions.length === 0 && (
                <div className="rounded-lg border border-dashed border-zinc-800 p-6 text-center text-xs text-zinc-500 font-mono">
                  All caught up! No problems due for spaced re-test today.
                </div>
              )}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-zinc-800/80 text-[11px] text-zinc-500">
            Fight the forgetting curve: Retesting hard problems locks pattern recognition into long-term memory.
          </div>
        </div>

        {/* Bento 5: 90-Day Discipline Heatmap (6 cols) */}
        <div className="rounded-xl border border-zinc-800/80 bg-[#121215] p-5 shadow-xs lg:col-span-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-zinc-800/80 pb-3">
              <div className="flex items-center gap-2">
                <Flame className="h-4 w-4 text-emerald-400" />
                <h3 className="font-mono text-sm font-semibold tracking-tight text-zinc-200">
                  90-DAY ACTIVITY HEATMAP
                </h3>
              </div>
              <span className="text-xs font-mono text-zinc-400">
                14-Day Streak Active
              </span>
            </div>

            <div className="mt-4">
              <div className="grid grid-flow-col grid-rows-7 gap-1.5 overflow-x-auto py-2">
                {heatmapCells.map((val, idx) => {
                  let bgClass = 'bg-zinc-900 border border-zinc-800/50';
                  if (val === 0) bgClass = 'bg-zinc-800';
                  else if (val === 2) bgClass = 'bg-emerald-600/70 border border-emerald-500/50';
                  else if (val >= 3) bgClass = 'bg-emerald-400 border border-emerald-300';
                  else if (val === -1) bgClass = 'bg-zinc-900/30 border border-zinc-900/40';

                  return (
                    <div
                      key={idx}
                      title={`Day ${idx + 1}`}
                      className={`h-3 w-3 rounded-xs ${bgClass} transition-colors`}
                    />
                  );
                })}
              </div>

              <div className="mt-3 flex items-center justify-between text-[11px] font-mono text-zinc-500">
                <span>Nov (Bridge) ➔ Dec ➔ Jan ➔ Feb (OAs)</span>
                <div className="flex items-center gap-1.5">
                  <span>Less</span>
                  <div className="h-2 w-2 rounded-xs bg-zinc-900" />
                  <div className="h-2 w-2 rounded-xs bg-emerald-700" />
                  <div className="h-2 w-2 rounded-xs bg-emerald-400" />
                  <span>More</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-zinc-800/80 text-[11px] text-zinc-400 font-mono flex items-center justify-between">
            <span>Consistency: 93% on-time</span>
            <span className="text-emerald-400">Shields Active: 1</span>
          </div>
        </div>
      </div>
    </div>
  );
};
