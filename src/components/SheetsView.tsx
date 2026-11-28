import React, { useState, useMemo } from 'react';
import { 
  Search, 
  ExternalLink, 
  ChevronDown, 
  ChevronRight, 
  FileEdit, 
  Check, 
  CheckCircle2, 
  RotateCcw,
  Code2,
  Folder,
  RotateCw,
  ChevronsUpDown,
  X
} from 'lucide-react';
import type { Problem, Difficulty, ProblemStatus } from '../types';
import { STEP_CATEGORIES } from '../data/initialData';

interface SheetsViewProps {
  problems: Problem[];
  cycleProblemStatus: (id: string) => void;
  saveProblemNotes: (id: string, notes: string) => void;
}

type ResourceFilter = 'all' | 'top50' | 'mazhar' | 'amazon' | 'striver' | 'lc150';

export const SheetsView: React.FC<SheetsViewProps> = ({
  problems,
  cycleProblemStatus,
  saveProblemNotes
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty | 'All'>('All');
  const [selectedStatus, setSelectedStatus] = useState<ProblemStatus | 'All'>('All');
  const [selectedResource, setSelectedResource] = useState<ResourceFilter>('all');
  
  // All topics start CLOSED on first view
  const [expandedSteps, setExpandedSteps] = useState<Record<string, boolean>>({});

  // Notes Modal state
  const [editingProblem, setEditingProblem] = useState<Problem | null>(null);
  const [noteContent, setNoteContent] = useState('');

  const isFiltering = searchQuery.trim() !== '' || selectedDifficulty !== 'All' || selectedStatus !== 'All' || selectedResource !== 'all';

  const resourceCounts = useMemo(() => {
    return {
      all: problems.length,
      top50: problems.filter(p => p.isOverallTop50 || p.tags?.includes('top50')).length,
      mazhar: problems.filter(p => p.source === 'Mazhar_Repo' || !!p.mazharPath || p.tags?.includes('mazhar')).length,
      amazon: problems.filter(p => p.source === 'Amazon_Top50' || p.tags?.includes('amazon')).length,
      striver: problems.filter(p => p.source === 'Striver_A2Z' || p.tags?.includes('striver')).length,
      lc150: problems.filter(p => p.source === 'LeetCode_150' || p.tags?.includes('lc150')).length,
    };
  }, [problems]);

  const toggleStep = (stepId: string) => {
    setExpandedSteps(prev => {
      const current = prev[stepId] !== undefined ? prev[stepId] : (isFiltering);
      return { ...prev, [stepId]: !current };
    });
  };

  const handleExpandAll = () => {
    const allOpen: Record<string, boolean> = {};
    STEP_CATEGORIES.forEach(cat => {
      allOpen[cat.id] = true;
    });
    setExpandedSteps(allOpen);
  };

  const handleCollapseAll = () => {
    const allClosed: Record<string, boolean> = {};
    STEP_CATEGORIES.forEach(cat => {
      allClosed[cat.id] = false;
    });
    setExpandedSteps(allClosed);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedDifficulty('All');
    setSelectedStatus('All');
    setSelectedResource('all');
    setExpandedSteps({});
  };

  const handleOpenNotes = (problem: Problem) => {
    setEditingProblem(problem);
    setNoteContent(problem.notes || '');
  };

  const handleSaveNotes = () => {
    if (editingProblem) {
      saveProblemNotes(editingProblem.id, noteContent);
      setEditingProblem(null);
    }
  };

  // Filter problems
  const filteredProblems = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();

    return problems.filter(p => {
      // 1. Search Query
      const matchesSearch = !q || p.title.toLowerCase().includes(q) || p.subtopic.toLowerCase().includes(q);

      // 2. Difficulty
      const matchesDiff = selectedDifficulty === 'All' || p.difficulty === selectedDifficulty;

      // 3. Status
      const matchesStatus = selectedStatus === 'All' || p.status === selectedStatus;
      
      // 4. Resource Sheet
      let matchesResource = true;
      if (selectedResource === 'top50') {
        matchesResource = !!p.isOverallTop50 || (p.tags?.includes('top50') ?? false);
      } else if (selectedResource === 'mazhar') {
        matchesResource = p.source === 'Mazhar_Repo' || !!p.mazharPath || (p.tags?.includes('mazhar') ?? false);
      } else if (selectedResource === 'amazon') {
        matchesResource = p.source === 'Amazon_Top50' || (p.tags?.includes('amazon') ?? false);
      } else if (selectedResource === 'striver') {
        matchesResource = p.source === 'Striver_A2Z' || (p.tags?.includes('striver') ?? false);
      } else if (selectedResource === 'lc150') {
        matchesResource = p.source === 'LeetCode_150' || (p.tags?.includes('lc150') ?? false);
      }

      return matchesSearch && matchesDiff && matchesStatus && matchesResource;
    });
  }, [problems, searchQuery, selectedDifficulty, selectedStatus, selectedResource]);

  // Group filtered problems by Step
  const stepGroups = useMemo(() => {
    return STEP_CATEGORIES.map(step => {
      const stepProblems = filteredProblems.filter(p => p.stepId === step.id);
      const totalInStep = problems.filter(p => p.stepId === step.id).length;
      const solvedInStep = problems.filter(p => p.stepId === step.id && p.status === 'solved').length;

      return {
        ...step,
        problems: stepProblems,
        totalInStep,
        solvedInStep,
        isComplete: totalInStep > 0 && solvedInStep === totalInStep
      };
    }).filter(group => {
      // When filtering, hide empty categories so user only sees matching categories!
      if (isFiltering) return group.problems.length > 0;
      return true;
    });
  }, [filteredProblems, problems, isFiltering]);

  const solvedCount = problems.filter(p => p.status === 'solved').length;

  return (
    <div className="space-y-6">
      {/* Curriculum Header */}
      <div className="rounded-xl border border-zinc-800/80 bg-[#121215] p-5 shadow-xs">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-emerald-950/50 border border-emerald-800/60 px-2.5 py-0.5 text-xs font-mono text-emerald-400">
                Curriculum & Interview Archives
              </span>
              <span className="text-xs font-mono text-zinc-500">
                235 Problems • Direct LeetCode + GitHub Ans
              </span>
            </div>
            <h2 className="text-lg font-bold font-mono tracking-tight text-zinc-100 mt-2">
              PROBLEM CURRICULUM
            </h2>
            <p className="text-xs text-zinc-400 mt-1 max-w-2xl">
              Click any topic to expand. Solve problems on live LeetCode, click <span className="text-emerald-400 font-mono">[ Ans ]</span> for C++ solutions, or click the green circle to log your progress.
            </p>
          </div>

          <div className="flex items-center gap-4 self-stretch md:self-auto justify-between md:justify-end border-t md:border-t-0 border-zinc-800/80 pt-3 md:pt-0">
            <div className="text-right">
              <span className="text-xs font-mono text-zinc-400">Progress</span>
              <div className="font-mono text-xl font-bold text-emerald-400">
                {solvedCount} <span className="text-xs text-zinc-500 font-normal">/ {problems.length}</span>
              </div>
            </div>
            <div className="h-10 w-28 bg-zinc-900 border border-zinc-800 rounded-lg p-2 flex flex-col justify-center">
              <div className="flex justify-between text-[10px] font-mono text-zinc-400 mb-1">
                <span>Total</span>
                <span>{Math.round((solvedCount / Math.max(1, problems.length)) * 100)}%</span>
              </div>
              <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                  style={{ width: `${(solvedCount / Math.max(1, problems.length)) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Resource Selector Tabs */}
        <div className="mt-5 pt-4 border-t border-zinc-800/80 flex flex-wrap items-center gap-2">
          <span className="text-xs font-mono text-zinc-500 mr-1">Resource:</span>
          {[
            { id: 'all', label: 'All Combined', count: resourceCounts.all },
            { id: 'top50', label: '⭐ Overall Top 50', count: resourceCounts.top50 },
            { id: 'mazhar', label: 'Mazhar Archive', count: resourceCounts.mazhar },
            { id: 'amazon', label: 'Amazon Top 150', count: resourceCounts.amazon },
            { id: 'striver', label: 'Striver A-Z', count: resourceCounts.striver },
            { id: 'lc150', label: 'LeetCode 150', count: resourceCounts.lc150 }
          ].map(res => (
            <button
              key={res.id}
              onClick={() => setSelectedResource(res.id as ResourceFilter)}
              className={`px-3 py-1.5 rounded-md text-xs font-mono font-medium transition-all flex items-center gap-1.5 ${
                selectedResource === res.id
                  ? 'bg-emerald-950/70 text-emerald-300 border border-emerald-700/80 shadow-xs'
                  : 'bg-zinc-900/60 text-zinc-400 border border-zinc-800 hover:border-zinc-700 hover:text-zinc-200'
              }`}
            >
              <span>{res.label}</span>
              <span className={`px-1.5 py-0.2 rounded text-[10px] ${
                selectedResource === res.id ? 'bg-emerald-900/70 text-emerald-200' : 'bg-zinc-800/90 text-zinc-500'
              }`}>
                {res.count}
              </span>
            </button>
          ))}
        </div>

        {/* Search & Difficulty Filter Toolbar */}
        <div className="mt-3 pt-3 border-t border-zinc-800/50 flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          {/* Search Box */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-zinc-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search problem title, pattern, or keyword..."
              className="w-full rounded-md border border-zinc-800 bg-zinc-900/80 pl-9 pr-3 py-1.5 text-xs text-zinc-200 placeholder-zinc-500 focus:border-zinc-700 focus:outline-hidden"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-2.5 text-zinc-500 hover:text-zinc-300"
              >
                <X className="h-3 w-3" />
              </button>
            )}
          </div>

          {/* Difficulty & Status Filter Badges */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Difficulty */}
            <div className="flex items-center rounded-md border border-zinc-800 bg-zinc-900/60 p-0.5 text-xs font-mono">
              {(['All', 'Easy', 'Medium', 'Hard'] as const).map(diff => (
                <button
                  key={diff}
                  onClick={() => setSelectedDifficulty(diff)}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] transition-colors ${
                    selectedDifficulty === diff 
                      ? 'bg-zinc-800 text-zinc-100 font-semibold shadow-xs' 
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {diff === 'Easy' && <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.5)]" />}
                  {diff === 'Medium' && <span className="h-2 w-2 rounded-full bg-amber-400 shadow-[0_0_6px_rgba(251,191,36,0.5)]" />}
                  {diff === 'Hard' && <span className="h-2 w-2 rounded-full bg-rose-500 shadow-[0_0_6px_rgba(244,63,94,0.5)]" />}
                  <span>{diff}</span>
                </button>
              ))}
            </div>

            {/* Status */}
            <div className="flex items-center rounded-md border border-zinc-800 bg-zinc-900/60 p-0.5 text-xs font-mono">
              {(['All', 'todo', 'solved', 'revisit'] as const).map(st => (
                <button
                  key={st}
                  onClick={() => setSelectedStatus(st)}
                  className={`px-2.5 py-1 rounded text-[11px] capitalize transition-colors ${
                    selectedStatus === st 
                      ? 'bg-zinc-800 text-zinc-100 font-semibold shadow-xs' 
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            {/* Reset Filters Button */}
            {isFiltering && (
              <button
                onClick={handleResetFilters}
                className="flex items-center gap-1 rounded-md border border-rose-900/50 bg-rose-950/30 px-2 py-1 text-[11px] font-mono text-rose-300 hover:bg-rose-900/40 transition-colors"
                title="Reset all active filters"
              >
                <RotateCw className="h-3 w-3" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Global Expand / Collapse Control */}
        <div className="mt-3 flex items-center justify-between text-xs font-mono text-zinc-500 pt-2 border-t border-zinc-800/40">
          <div>
            <span>Showing <strong className="text-zinc-200">{filteredProblems.length}</strong> of {problems.length} problems across <strong className="text-zinc-200">{stepGroups.length}</strong> categories</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleExpandAll}
              className="hover:text-emerald-400 transition-colors flex items-center gap-1"
            >
              <ChevronsUpDown className="h-3 w-3" />
              <span>Expand All</span>
            </button>
            <span>•</span>
            <button
              onClick={handleCollapseAll}
              className="hover:text-zinc-300 transition-colors"
            >
              Collapse All
            </button>
          </div>
        </div>
      </div>

      {/* Step by Step Accordions */}
      <div className="space-y-4">
        {stepGroups.map(group => {
          const isExpanded = expandedSteps[group.id] !== undefined 
            ? expandedSteps[group.id] 
            : (isFiltering && group.problems.length > 0);

          return (
            <div
              key={group.id}
              className="rounded-xl border border-zinc-800/80 bg-[#121215] overflow-hidden shadow-xs transition-all"
            >
              {/* Accordion Header */}
              <button
                onClick={() => toggleStep(group.id)}
                className="w-full flex items-center justify-between p-4 bg-zinc-900/30 hover:bg-zinc-900/60 transition-colors text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="text-zinc-500">
                    {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                  </div>
                  <div>
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <span className="font-mono text-sm font-bold text-zinc-100">
                        {group.title}
                      </span>
                      {group.folderUrl && (
                        <a
                          href={group.folderUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="flex items-center gap-1 rounded border border-zinc-800 bg-zinc-900/90 hover:bg-zinc-800 hover:border-zinc-700 px-2 py-0.5 text-[10px] font-mono text-zinc-400 hover:text-emerald-300 transition-colors"
                          title="Open full topic folder in GitHub repository"
                        >
                          <Folder className="h-3 w-3 text-emerald-400" />
                          <span>Topic Folder</span>
                          <ExternalLink className="h-2.5 w-2.5 text-zinc-500" />
                        </a>
                      )}
                      {group.isComplete && (
                        <span className="flex items-center gap-1 rounded bg-emerald-950/60 border border-emerald-800/50 px-1.5 py-0.2 text-[10px] font-mono text-emerald-400">
                          <CheckCircle2 className="h-3 w-3" /> Topic Cleared
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-zinc-400 mt-0.5">{group.description}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-zinc-400">
                    {isFiltering ? (
                      <span className="text-emerald-400 font-semibold">{group.problems.length} matching</span>
                    ) : (
                      <span>{group.solvedInStep} / {group.totalInStep} Solved</span>
                    )}
                  </span>
                  <div className="hidden sm:block h-1.5 w-20 bg-zinc-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald-500 rounded-full transition-all duration-300"
                      style={{ width: `${(group.solvedInStep / Math.max(1, group.totalInStep)) * 100}%` }}
                    />
                  </div>
                </div>
              </button>

              {/* Accordion Content (Problem Rows) */}
              {isExpanded && (
                <div className="border-t border-zinc-800/80 divide-y divide-zinc-800/50">
                  {group.problems.map(problem => {
                    return (
                      <div
                        key={problem.id}
                        className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3.5 hover:bg-zinc-900/40 transition-colors gap-3"
                      >
                        {/* Status Toggle & Problem Title */}
                        <div className="flex items-start sm:items-center gap-3 min-w-0 flex-1">
                          {/* Circular Status Toggle (Green Checkmark Circle when solved, zero text) */}
                          <button
                            onClick={() => cycleProblemStatus(problem.id)}
                            className="relative mt-0.5 sm:mt-0 flex shrink-0 items-center justify-center transition-transform active:scale-90"
                            title={
                              problem.status === 'solved'
                                ? 'Solved (Click to queue for Revisit)'
                                : problem.status === 'revisit'
                                ? 'Revisit queued (Click to mark Todo)'
                                : 'Todo (Click to mark Solved)'
                            }
                          >
                            {problem.status === 'solved' && (
                              <div className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-zinc-950 shadow-[0_0_10px_rgba(16,185,129,0.4)] transition-all">
                                <Check className="h-3.5 w-3.5 stroke-[3]" />
                              </div>
                            )}
                            {problem.status === 'revisit' && (
                              <div className="flex h-5 w-5 items-center justify-center rounded-full border border-amber-500/80 bg-amber-950/40 text-amber-400 shadow-[0_0_8px_rgba(245,158,11,0.25)] transition-all">
                                <RotateCcw className="h-3 w-3" />
                              </div>
                            )}
                            {problem.status === 'todo' && (
                              <div className="h-5 w-5 rounded-full border border-zinc-700 bg-zinc-900/80 hover:border-emerald-500/60 hover:bg-zinc-800 transition-all" />
                            )}
                          </button>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <a
                                href={problem.url}
                                target="_blank"
                                rel="noreferrer"
                                className="text-xs font-medium text-zinc-200 hover:text-emerald-400 transition-colors flex items-center gap-1 truncate"
                              >
                                <span className={problem.status === 'solved' ? 'text-zinc-100 font-medium' : 'text-zinc-300'}>
                                  {problem.title}
                                </span>
                                <ExternalLink className="h-3 w-3 shrink-0 text-zinc-500 opacity-60 hover:opacity-100" />
                              </a>
                              {problem.isOverallTop50 && (
                                <span className="rounded bg-amber-950/40 border border-amber-800/40 px-1.5 py-0.2 text-[9px] font-mono text-amber-300">
                                  Top 50
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-2 mt-1 text-[10px] font-mono text-zinc-500 flex-wrap">
                              <span>{problem.subtopic}</span>
                              {problem.tags && problem.tags.length > 0 && (
                                <>
                                  <span>•</span>
                                  <div className="flex items-center gap-1.5 flex-wrap">
                                    {problem.tags.includes('amazon') && (
                                      <span className="rounded bg-orange-950/40 border border-orange-800/40 px-1.5 py-0.2 text-[9px] font-mono text-orange-300">
                                        Amazon 150
                                      </span>
                                    )}
                                    {problem.tags.includes('striver') && (
                                      <span className="rounded bg-sky-950/40 border border-sky-800/40 px-1.5 py-0.2 text-[9px] font-mono text-sky-300">
                                        Striver
                                      </span>
                                    )}
                                    {problem.tags.includes('lc150') && (
                                      <span className="rounded bg-indigo-950/40 border border-indigo-800/40 px-1.5 py-0.2 text-[9px] font-mono text-indigo-300">
                                        LC 150
                                      </span>
                                    )}
                                  </div>
                                </>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Actions & Links */}
                        <div className="flex items-center gap-2.5 self-end sm:self-center shrink-0">
                          {/* Difficulty with Clean Colored Dot / Circle */}
                          <div className="flex items-center gap-1.5 rounded-md border border-zinc-800/80 bg-zinc-900/60 px-2 py-0.5 text-[11px] font-mono">
                            <span className={`h-2 w-2 rounded-full ${
                              problem.difficulty === 'Easy'
                                ? 'bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.5)]'
                                : problem.difficulty === 'Medium'
                                ? 'bg-amber-400 shadow-[0_0_6px_rgba(251,191,36,0.5)]'
                                : 'bg-rose-500 shadow-[0_0_6px_rgba(244,63,94,0.5)]'
                            }`} />
                            <span className={
                              problem.difficulty === 'Easy' ? 'text-emerald-400' :
                              problem.difficulty === 'Medium' ? 'text-amber-400' : 'text-rose-400'
                            }>
                              {problem.difficulty}
                            </span>
                          </div>

                          {/* Active GitHub Ans Link */}
                          {problem.mazharPath && (
                            <a
                              href={problem.mazharPath}
                              target="_blank"
                              rel="noreferrer"
                              className="flex items-center gap-1 rounded border border-zinc-800 bg-zinc-900/80 hover:bg-zinc-800 hover:border-zinc-700 px-2 py-0.5 text-[11px] font-mono text-emerald-400 hover:text-emerald-300 transition-colors"
                              title="View Solution on GitHub"
                            >
                              <Code2 className="h-3 w-3 text-emerald-400" />
                              <span>Ans</span>
                            </a>
                          )}

                          {/* Notes Button */}
                          <button
                            onClick={() => handleOpenNotes(problem)}
                            className={`flex items-center gap-1 rounded border px-2 py-1 text-[11px] font-mono transition-colors ${
                              problem.notes
                                ? 'border-purple-800/50 bg-purple-950/30 text-purple-300 hover:bg-purple-900/40'
                                : 'border-zinc-800 bg-zinc-900/80 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                            }`}
                          >
                            <FileEdit className="h-3 w-3" />
                            <span>{problem.notes ? 'Notes' : '+ Note'}</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}

        {/* Empty state when no problems match filters */}
        {stepGroups.length === 0 && (
          <div className="rounded-xl border border-dashed border-zinc-800 p-12 text-center bg-[#121215]">
            <p className="text-sm font-mono text-zinc-400">No problems match your selected filters.</p>
            <p className="text-xs text-zinc-500 mt-1">Try clearing the search query, difficulty, or resource tab.</p>
            <button
              onClick={handleResetFilters}
              className="mt-4 rounded-md border border-zinc-700 bg-zinc-800 px-3 py-1.5 text-xs font-mono text-zinc-200 hover:bg-zinc-700 transition-colors"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>

      {/* Notes Modal */}
      {editingProblem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4">
          <div className="w-full max-w-xl rounded-xl border border-zinc-800 bg-[#121215] p-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <div>
                <span className="text-[10px] font-mono uppercase text-emerald-400">Personal Pattern Debrief</span>
                <h3 className="text-sm font-bold font-mono text-zinc-100">{editingProblem.title}</h3>
              </div>
              <span className="text-xs font-mono text-zinc-500">{editingProblem.difficulty}</span>
            </div>

            <div className="mt-4">
              <label className="block text-xs font-mono text-zinc-400 mb-1.5">
                Intuition, Gotchas & Complexity Notes (Markdown supported):
              </label>
              <textarea
                rows={6}
                value={noteContent}
                onChange={e => setNoteContent(e.target.value)}
                placeholder="e.g. State transition dp[i] = dp[i-1] + ... Boundary condition where i == 0. Monotonic stack order: descending."
                className="w-full rounded-lg border border-zinc-800 bg-zinc-900/80 p-3 text-xs font-mono text-zinc-200 placeholder-zinc-600 focus:border-zinc-700 focus:outline-hidden"
              />
            </div>

            <div className="mt-4 flex items-center justify-end gap-2 pt-3 border-t border-zinc-800">
              <button
                onClick={() => setEditingProblem(null)}
                className="rounded-md border border-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-400 hover:bg-zinc-800"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveNotes}
                className="rounded-md bg-emerald-600 hover:bg-emerald-500 px-4 py-1.5 text-xs font-medium text-white transition-colors"
              >
                Save Notes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
