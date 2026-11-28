import React from 'react';
import { CheckCircle2, AlertCircle, Clock, ExternalLink } from 'lucide-react';
import type { RevisionItem, Problem } from '../types';

interface RevisionViewProps {
  revisions: RevisionItem[];
  problems: Problem[];
  retestRevision: (id: string) => void;
  onNavigateToSheets?: () => void;
}

export const RevisionView: React.FC<RevisionViewProps> = ({
  revisions,
  problems,
  retestRevision,
  onNavigateToSheets
}) => {
  const todayStr = new Date().toISOString().split('T')[0];

  const dueRevisions = revisions.filter(r => !r.completed && r.nextReviewDate <= todayStr);
  const upcomingRevisions = revisions.filter(r => !r.completed && r.nextReviewDate > todayStr);
  const masteredRevisions = revisions.filter(r => r.completed);

  const getProblemUrl = (problemId: string) => {
    const p = problems.find(prob => prob.id === problemId);
    return p ? p.url : 'https://leetcode.com';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-xl border border-zinc-800/80 bg-[#121215] p-5 shadow-xs">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-amber-950/50 border border-amber-800/60 px-2.5 py-0.5 text-xs font-mono text-amber-400">
                Anti-Oblivion Engine
              </span>
              <span className="text-xs font-mono text-zinc-500">
                Spaced Repetition (Day 3 ➔ Day 7 ➔ Day 14)
              </span>
            </div>
            <h2 className="text-lg font-bold font-mono tracking-tight text-zinc-100 mt-2">
              SPACED REVISION RADAR
            </h2>
            <p className="text-xs text-zinc-400 mt-1 max-w-2xl">
              "Solving 300 problems is useless if you forget the DP state transition in the actual OA." Problems marked with <span className="text-amber-400 font-mono">Revisit</span> appear here automatically for scheduled mental re-testing.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="rounded-lg border border-zinc-800 bg-zinc-900/80 p-3 text-center">
              <span className="text-[10px] font-mono uppercase text-zinc-500">Due Today</span>
              <div className="font-mono text-lg font-bold text-amber-400">{dueRevisions.length}</div>
            </div>
            <div className="rounded-lg border border-zinc-800 bg-zinc-900/80 p-3 text-center">
              <span className="text-[10px] font-mono uppercase text-zinc-500">Mastered</span>
              <div className="font-mono text-lg font-bold text-emerald-400">{masteredRevisions.length}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Due Today Queue */}
      <div className="rounded-xl border border-amber-900/40 bg-[#121215] p-5 shadow-xs">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 text-amber-400" />
            <h3 className="font-mono text-sm font-semibold tracking-tight text-zinc-100">
              DUE FOR RE-TEST TODAY ({dueRevisions.length})
            </h3>
          </div>
          <span className="text-xs font-mono text-amber-400/80">Action Required</span>
        </div>

        <div className="mt-4 space-y-3">
          {dueRevisions.map(item => (
            <div
              key={item.id}
              className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 rounded-lg border border-zinc-800 bg-zinc-900/60 p-4 hover:border-zinc-700 transition-colors"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  {/* Difficulty Dot */}
                  <div className="flex items-center gap-1.5 rounded-md border border-zinc-800 bg-zinc-900/80 px-2 py-0.5 text-[10px] font-mono">
                    <span className={`h-1.5 w-1.5 rounded-full ${
                      item.difficulty === 'Easy'
                        ? 'bg-emerald-400 shadow-[0_0_5px_rgba(52,211,153,0.5)]'
                        : item.difficulty === 'Medium'
                        ? 'bg-amber-400 shadow-[0_0_5px_rgba(251,191,36,0.5)]'
                        : 'bg-rose-500 shadow-[0_0_5px_rgba(244,63,94,0.5)]'
                    }`} />
                    <span className={
                      item.difficulty === 'Easy' ? 'text-emerald-400' :
                      item.difficulty === 'Medium' ? 'text-amber-400' : 'text-rose-400'
                    }>
                      {item.difficulty}
                    </span>
                  </div>
                  <a
                    href={getProblemUrl(item.problemId)}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-medium text-zinc-200 hover:text-emerald-400 transition-colors flex items-center gap-1"
                  >
                    <span>{item.problemTitle}</span>
                    <ExternalLink className="h-3 w-3 text-zinc-500" />
                  </a>
                </div>

                {item.notes && (
                  <p className="mt-2 text-xs font-mono text-zinc-400 bg-zinc-950/60 border border-zinc-800/80 p-2 rounded-md">
                    💡 Gotcha note: {item.notes}
                  </p>
                )}

                <div className="mt-2 flex items-center gap-3 text-[11px] font-mono text-zinc-500">
                  <span>Cycle Stage: {item.stage} of 3</span>
                  <span>•</span>
                  <span>Due: {item.nextReviewDate}</span>
                </div>
              </div>

              <button
                onClick={() => retestRevision(item.id)}
                className="flex items-center gap-1.5 shrink-0 rounded-md bg-emerald-600/90 hover:bg-emerald-500 px-3 py-1.5 text-xs font-mono font-medium text-white transition-colors"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>Mark Retested (+20 XP)</span>
              </button>
            </div>
          ))}

          {dueRevisions.length === 0 && (
            <div className="rounded-lg border border-dashed border-zinc-800 p-8 text-center text-xs font-mono text-zinc-500">
              🎉 Zero revision backlog! All queued problems have been reviewed on schedule.
            </div>
          )}
        </div>
      </div>

      {/* Upcoming Radar Queue */}
      <div className="rounded-xl border border-zinc-800/80 bg-[#121215] p-5 shadow-xs">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-zinc-400" />
            <h3 className="font-mono text-sm font-semibold tracking-tight text-zinc-200">
              UPCOMING RE-TESTS THIS WEEK ({upcomingRevisions.length})
            </h3>
          </div>
          <span className="text-xs font-mono text-zinc-500">Warping In</span>
        </div>

        <div className="mt-4 space-y-2.5">
          {upcomingRevisions.map(item => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-3 rounded-lg border border-zinc-800/60 bg-zinc-900/30 p-3"
            >
              <div className="flex items-center gap-2.5">
                <div className="flex items-center gap-1.5 rounded-md border border-zinc-800 bg-zinc-900/80 px-2 py-0.5 text-[10px] font-mono">
                  <span className={`h-1.5 w-1.5 rounded-full ${
                    item.difficulty === 'Easy'
                      ? 'bg-emerald-400'
                      : item.difficulty === 'Medium'
                      ? 'bg-amber-400'
                      : 'bg-rose-500'
                  }`} />
                  <span className={
                    item.difficulty === 'Easy' ? 'text-emerald-400' :
                    item.difficulty === 'Medium' ? 'text-amber-400' : 'text-rose-400'
                  }>
                    {item.difficulty}
                  </span>
                </div>
                <span className="text-xs font-medium text-zinc-300">{item.problemTitle}</span>
              </div>

              <div className="flex items-center gap-3 text-xs font-mono text-zinc-400">
                <span>Stage {item.stage}</span>
                <span className="text-zinc-500">Due {item.nextReviewDate}</span>
              </div>
            </div>
          ))}

          {upcomingRevisions.length === 0 && (
            <div className="py-4 text-center">
              <p className="text-xs font-mono text-zinc-500">
                No upcoming revisions queued. Mark tricky problems as "Revisit" in the curriculum sheets.
              </p>
              {onNavigateToSheets && (
                <button
                  onClick={onNavigateToSheets}
                  className="mt-2 text-xs font-mono text-emerald-400 hover:text-emerald-300 transition-colors"
                >
                  Browse Curriculum Sheets ➔
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
