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
      <div className="card-chai p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="rounded-full bg-orange-500/10 border border-orange-500/25 px-2.5 py-0.5 text-[11px] font-medium text-orange-300">
                Anti-Oblivion Engine
              </span>
              <span className="text-xs text-zinc-500 font-mono">
                Spaced Repetition (Day 3 ➔ Day 7 ➔ Day 14)
              </span>
            </div>
            <h2 className="text-xl font-bold tracking-tight text-white mt-2">
              Spaced Revision Radar
            </h2>
            <p className="text-xs text-zinc-400 mt-1 max-w-2xl leading-relaxed">
              "Solving 300 problems is useless if you forget the DP state transition in the actual OA." Problems marked with <span className="text-orange-400 font-medium">Revisit</span> appear here automatically for scheduled mental re-testing.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="rounded-xl border border-white/[0.06] bg-[#18181c] p-3 text-center min-w-[85px]">
              <span className="text-[10px] font-mono uppercase text-zinc-500">Due Today</span>
              <div className="text-xl font-bold font-mono text-orange-400 mt-0.5">{dueRevisions.length}</div>
            </div>
            <div className="rounded-xl border border-white/[0.06] bg-[#18181c] p-3 text-center min-w-[85px]">
              <span className="text-[10px] font-mono uppercase text-zinc-500">Mastered</span>
              <div className="text-xl font-bold font-mono text-emerald-400 mt-0.5">{masteredRevisions.length}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Due Today Queue */}
      <div className="card-chai p-6">
        <div className="flex items-center justify-between border-b border-white/[0.06] pb-3.5">
          <div className="flex items-center gap-2.5">
            <AlertCircle className="h-4 w-4 text-orange-400" />
            <h3 className="text-sm font-bold tracking-tight text-white">
              Due For Re-Test Today ({dueRevisions.length})
            </h3>
          </div>
          <span className="text-xs font-mono text-orange-400/90 font-medium">Action Required</span>
        </div>

        <div className="mt-4 space-y-3">
          {dueRevisions.map(item => (
            <div
              key={item.id}
              className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-[#18181c] p-4 hover:border-white/[0.14] transition-colors"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2.5">
                  {/* Difficulty Dot */}
                  <div className="flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-[#22222a] px-2 py-0.5 text-[10px]">
                    <span className={`h-1.5 w-1.5 rounded-full ${
                      item.difficulty === 'Easy'
                        ? 'bg-emerald-400'
                        : item.difficulty === 'Medium'
                        ? 'bg-amber-400'
                        : 'bg-rose-400'
                    }`} />
                    <span className="text-zinc-300 font-medium">
                      {item.difficulty}
                    </span>
                  </div>
                  <a
                    href={getProblemUrl(item.problemId)}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-medium text-zinc-200 hover:text-orange-400 transition-colors flex items-center gap-1"
                  >
                    <span>{item.problemTitle}</span>
                    <ExternalLink className="h-3 w-3 text-zinc-500" />
                  </a>
                </div>

                {item.notes && (
                  <p className="mt-2 text-xs font-mono text-zinc-400 bg-[#121215] border border-white/[0.06] p-2.5 rounded-lg leading-relaxed">
                    💡 Gotcha note: {item.notes}
                  </p>
                )}

                <div className="mt-2 flex items-center gap-3 text-[11px] text-zinc-500">
                  <span className="font-mono">Cycle Stage: {item.stage} of 3</span>
                  <span>•</span>
                  <span className="font-mono">Due: {item.nextReviewDate}</span>
                </div>
              </div>

              <button
                onClick={() => retestRevision(item.id)}
                className="flex items-center gap-1.5 shrink-0 rounded-lg bg-orange-500 hover:bg-orange-600 px-3.5 py-2 text-xs font-medium text-white transition-colors shadow-xs"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>Mark Retested (+20 XP)</span>
              </button>
            </div>
          ))}

          {dueRevisions.length === 0 && (
            <div className="rounded-xl border border-dashed border-white/[0.08] p-8 text-center text-xs text-zinc-500">
              🎉 Zero revision backlog! All queued problems have been reviewed on schedule.
            </div>
          )}
        </div>
      </div>

      {/* Upcoming Radar Queue */}
      <div className="card-chai p-6">
        <div className="flex items-center justify-between border-b border-white/[0.06] pb-3.5">
          <div className="flex items-center gap-2.5">
            <Clock className="h-4 w-4 text-zinc-400" />
            <h3 className="text-sm font-bold tracking-tight text-white">
              Upcoming Re-Tests This Week ({upcomingRevisions.length})
            </h3>
          </div>
          <span className="text-xs font-mono text-zinc-500">Upcoming</span>
        </div>

        <div className="mt-4 space-y-2.5">
          {upcomingRevisions.map(item => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-[#18181c] p-3.5"
            >
              <div className="flex items-center gap-2.5">
                <div className="flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-[#22222a] px-2 py-0.5 text-[10px]">
                  <span className={`h-1.5 w-1.5 rounded-full ${
                    item.difficulty === 'Easy'
                      ? 'bg-emerald-400'
                      : item.difficulty === 'Medium'
                      ? 'bg-amber-400'
                      : 'bg-rose-400'
                  }`} />
                  <span className="text-zinc-300 font-medium">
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
            <div className="py-6 text-center">
              <p className="text-xs text-zinc-500">
                No upcoming revisions queued. Mark tricky problems as "Revisit" in the curriculum sheets.
              </p>
              {onNavigateToSheets && (
                <button
                  onClick={onNavigateToSheets}
                  className="mt-3 text-xs font-medium text-orange-400 hover:text-orange-300 transition-colors"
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
