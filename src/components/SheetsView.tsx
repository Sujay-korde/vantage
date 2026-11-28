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
      <div className="card-chai p-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="rounded-full bg-orange-500/10 border border-orange-500/25 px-2.5 py-0.5 text-[11px] font-medium text-orange-300">
                Placement Curriculum
              </span>
              <span className="text-xs text-zinc-500">
                235 Problems • Live LeetCode + GitHub Ans
              </span>
            </div>
            <h2 className="text-xl font-bold tracking-tight text-white mt-2">
              Problem Curriculum
            </h2>
            <p className="text-xs text-zinc-400 mt-1 max-w-2xl leading-relaxed">
              Explore curated patterns. Solve live on LeetCode, inspect verified solutions via <span className="text-orange-400 font-mono">[ Ans ]</span>, and track your active progress.
            </p>
          </div>

          <div className="flex items-center gap-5 self-stretch md:self-auto justify-between md:justify-end border-t md:border-t-0 border-white/[0.06] pt-3 md:pt-0">
            <div className="text-right">
              <span className="text-xs text-zinc-500 block">Solved Ratio</span>
              <div className="text-2xl font-bold tracking-tight text-white">
                {solvedCount} <span className="text-xs text-zinc-500 font-normal">/ {problems.length}</span>
              </div>
            </div>
            <div className="h-11 w-32 bg-[#18181c] border border-white/[0.06] rounded-xl p-2.5 flex flex-col justify-center">
              <div className="flex justify-between text-[11px] text-zinc-400 mb-1 font-medium">
                <span>Progress</span>
                <span className="text-orange-400">{Math.round((solvedCount / Math.max(1, problems.length)) * 100)}%</span>
              </div>
              <div className="h-1.5 w-full bg-zinc-800/80 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-orange-500 to-amber-500 rounded-full transition-all duration-500"
                  style={{ width: `${(solvedCount / Math.max(1, problems.length)) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Resource Selector Tabs */}
        <div className="mt-6 pt-5 border-t border-white/[0.06] flex flex-wrap items-center gap-2">
          <span className="text-xs text-zinc-500 mr-1.5 font-medium">Archive:</span>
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
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-2 ${
                selectedResource === res.id
                  ? 'bg-orange-500/15 text-orange-200 border border-orange-500/35 shadow-xs'
                  : 'bg-[#18181c] text-zinc-400 border border-white/[0.06] hover:border-white/[0.12] hover:text-zinc-200'
              }`}
            >
              <span>{res.label}</span>
              <span className={`px-1.5 py-0.2 rounded text-[10px] font-mono ${
                selectedResource === res.id ? 'bg-orange-500/30 text-orange-200 font-semibold' : 'bg-zinc-800/80 text-zinc-500'
              }`}>
                {res.count}
              </span>
            </button>
          ))}
        </div>

        {/* Search & Difficulty Filter Toolbar */}
        <div className="mt-4 pt-4 border-t border-white/[0.06] flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          {/* Search Box */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-2.5 h-3.5 w-3.5 text-zinc-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search problem title, pattern, or keyword..."
              className="w-full rounded-lg border border-white/[0.08] bg-[#18181c] pl-9 pr-3 py-2 text-xs text-zinc-200 placeholder-zinc-500 focus:border-orange-500/40 focus:outline-hidden transition-colors"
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
            <div className="flex items-center rounded-lg border border-white/[0.08] bg-[#18181c] p-0.5 text-xs">
              {(['All', 'Easy', 'Medium', 'Hard'] as const).map(diff => (
                <button
                  key={diff}
                  onClick={() => setSelectedDifficulty(diff)}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs transition-colors ${
                    selectedDifficulty === diff 
                      ? 'bg-[#24242c] text-white font-medium shadow-xs' 
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {diff === 'Easy' && <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />}
                  {diff === 'Medium' && <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />}
                  {diff === 'Hard' && <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />}
                  <span>{diff}</span>
                </button>
              ))}
            </div>

            {/* Status */}
            <div className="flex items-center rounded-lg border border-white/[0.08] bg-[#18181c] p-0.5 text-xs">
              {(['All', 'todo', 'solved', 'revisit'] as const).map(st => (
                <button
                  key={st}
                  onClick={() => setSelectedStatus(st)}
                  className={`px-3 py-1 rounded-md text-xs capitalize transition-colors ${
                    selectedStatus === st 
                      ? 'bg-[#24242c] text-white font-medium shadow-xs' 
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
                className="flex items-center gap-1.5 rounded-lg border border-orange-500/30 bg-orange-500/10 px-2.5 py-1.5 text-xs font-medium text-orange-300 hover:bg-orange-500/20 transition-colors"
                title="Reset all active filters"
              >
                <RotateCw className="h-3 w-3" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Global Expand / Collapse Control */}
        <div className="mt-4 flex items-center justify-between text-xs text-zinc-500 pt-3 border-t border-white/[0.06]">
          <div>
            <span>Showing <strong className="text-zinc-200 font-semibold">{filteredProblems.length}</strong> of {problems.length} problems across <strong className="text-zinc-200 font-semibold">{stepGroups.length}</strong> categories</span>
          </div>
          <div className="flex items-center gap-2.5 font-medium">
            <button
              onClick={handleExpandAll}
              className="hover:text-orange-400 transition-colors flex items-center gap-1"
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
      <div className="space-y-3.5">
        {stepGroups.map(group => {
          const isExpanded = expandedSteps[group.id] !== undefined 
            ? expandedSteps[group.id] 
            : (isFiltering && group.problems.length > 0);

          return (
            <div
              key={group.id}
              className="card-chai overflow-hidden"
            >
              {/* Accordion Header */}
              <button
                onClick={() => toggleStep(group.id)}
                className="w-full flex items-center justify-between p-4 sm:p-5 hover:bg-white/[0.02] transition-colors text-left"
              >
                <div className="flex items-center gap-3.5">
                  <div className="text-zinc-500">
                    {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                  </div>
                  <div>
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <span className="text-sm font-semibold text-white tracking-tight">
                        {group.title}
                      </span>
                      {group.folderUrl && (
                        <a
                          href={group.folderUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="flex items-center gap-1 rounded-md border border-white/[0.08] bg-[#1a1a20] hover:border-white/[0.16] px-2 py-0.5 text-[11px] text-zinc-400 hover:text-orange-300 transition-colors"
                          title="Open topic folder in GitHub repository"
                        >
                          <Folder className="h-3 w-3 text-orange-400" />
                          <span>Topic Folder</span>
                          <ExternalLink className="h-2.5 w-2.5 text-zinc-500" />
                        </a>
                      )}
                      {group.isComplete && (
                        <span className="flex items-center gap-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 px-2 py-0.2 text-[10px] font-medium text-emerald-300">
                          <CheckCircle2 className="h-3 w-3" /> Completed
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-zinc-400 mt-0.5">{group.description}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-zinc-400">
                    {isFiltering ? (
                      <span className="text-orange-400 font-medium">{group.problems.length} matching</span>
                    ) : (
                      <span>{group.solvedInStep} / {group.totalInStep}</span>
                    )}
                  </span>
                  <div className="hidden sm:block h-1.5 w-20 bg-zinc-800/80 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-orange-500 to-amber-500 rounded-full transition-all duration-300"
                      style={{ width: `${(group.solvedInStep / Math.max(1, group.totalInStep)) * 100}%` }}
                    />
                  </div>
                </div>
              </button>

              {/* Accordion Content (Problem Rows) */}
              {isExpanded && (
                <div className="border-t border-white/[0.06] divide-y divide-white/[0.04]">
                  {group.problems.length === 0 ? (
                    <div className="p-6 text-center bg-white/[0.01]">
                      <p className="text-xs text-zinc-400 font-medium">
                        Folder initialized from Striver's A2Z Curriculum.
                      </p>
                      <p className="text-[11px] text-zinc-500 mt-1">
                        Problems for this pattern will be mapped here soon.
                      </p>
                    </div>
                  ) : (
                    group.problems.map(problem => {
                    return (
                      <div
                        key={problem.id}
                        className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3.5 sm:px-5 hover:bg-white/[0.02] transition-colors gap-3"
                      >
                        {/* Status Toggle & Problem Title */}
                        <div className="flex items-start sm:items-center gap-3.5 min-w-0 flex-1">
                          {/* Circular Status Toggle (Orange check circle when solved) */}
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
                              <div className="flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-[#0c0c0e] shadow-[0_0_10px_rgba(249,115,22,0.35)] transition-all">
                                <Check className="h-3.5 w-3.5 stroke-[3]" />
                              </div>
                            )}
                            {problem.status === 'revisit' && (
                              <div className="flex h-5 w-5 items-center justify-center rounded-full border border-amber-500/60 bg-amber-500/10 text-amber-300 shadow-[0_0_8px_rgba(245,158,11,0.2)] transition-all">
                                <RotateCcw className="h-3 w-3" />
                              </div>
                            )}
                            {problem.status === 'todo' && (
                              <div className="h-5 w-5 rounded-full border border-white/20 bg-transparent hover:border-orange-500/60 hover:bg-white/[0.04] transition-all" />
                            )}
                          </button>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <a
                                href={problem.url}
                                target="_blank"
                                rel="noreferrer"
                                className="text-xs font-medium text-zinc-200 hover:text-orange-400 transition-colors flex items-center gap-1.5 truncate"
                              >
                                <span className={problem.status === 'solved' ? 'text-white font-medium' : 'text-zinc-300'}>
                                  {problem.title}
                                </span>
                                <ExternalLink className="h-3 w-3 shrink-0 text-zinc-500 opacity-60 hover:opacity-100" />
                              </a>
                              {problem.isOverallTop50 && (
                                <span className="rounded-full bg-orange-500/10 border border-orange-500/25 px-2 py-0.2 text-[10px] font-medium text-orange-300">
                                  Top 50
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-2 mt-1 text-[11px] text-zinc-500 flex-wrap">
                              <span>{problem.subtopic}</span>
                              {problem.tags && problem.tags.length > 0 && (
                                <>
                                  <span>•</span>
                                  <div className="flex items-center gap-1.5 flex-wrap">
                                    {problem.tags.includes('amazon') && (
                                      <span className="rounded-md bg-white/[0.04] border border-white/[0.06] px-1.5 py-0.2 text-[10px] text-zinc-300">
                                        Amazon 150
                                      </span>
                                    )}
                                    {problem.tags.includes('striver') && (
                                      <span className="rounded-md bg-white/[0.04] border border-white/[0.06] px-1.5 py-0.2 text-[10px] text-zinc-300">
                                        Striver
                                      </span>
                                    )}
                                    {problem.tags.includes('lc150') && (
                                      <span className="rounded-md bg-white/[0.04] border border-white/[0.06] px-1.5 py-0.2 text-[10px] text-zinc-300">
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
                          {/* Difficulty with Clean Neutral Styling */}
                          <div className="flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-[#1a1a20] px-2.5 py-1 text-[11px]">
                            <span className={`h-1.5 w-1.5 rounded-full ${
                              problem.difficulty === 'Easy'
                                ? 'bg-emerald-400'
                                : problem.difficulty === 'Medium'
                                ? 'bg-amber-400'
                                : 'bg-rose-400'
                            }`} />
                            <span className="text-zinc-300 font-medium">
                              {problem.difficulty}
                            </span>
                          </div>

                          {/* Active GitHub Ans Link */}
                          {problem.mazharPath && (
                            <a
                              href={problem.mazharPath}
                              target="_blank"
                              rel="noreferrer"
                              className="flex items-center gap-1 rounded-md border border-orange-500/30 bg-orange-500/10 hover:bg-orange-500/20 px-2.5 py-1 text-[11px] font-mono text-orange-300 hover:text-orange-200 transition-colors"
                              title="View Solution on GitHub"
                            >
                              <Code2 className="h-3 w-3 text-orange-400" />
                              <span>Ans</span>
                            </a>
                          )}

                          {/* Notes Button */}
                          <button
                            onClick={() => handleOpenNotes(problem)}
                            className={`flex items-center gap-1 rounded-md border px-2.5 py-1 text-[11px] transition-colors ${
                              problem.notes
                                ? 'border-orange-500/30 bg-orange-500/10 text-orange-300'
                                : 'border-white/[0.08] bg-[#1a1a20] text-zinc-400 hover:text-zinc-200 hover:border-white/[0.14]'
                            }`}
                          >
                            <FileEdit className="h-3 w-3" />
                            <span>{problem.notes ? 'Notes' : '+ Note'}</span>
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
                </div>
              )}
            </div>
          );
        })}

        {/* Empty state when no problems match filters */}
        {stepGroups.length === 0 && (
          <div className="card-chai p-12 text-center">
            <p className="text-sm text-zinc-300 font-medium">No problems match your selected filters.</p>
            <p className="text-xs text-zinc-500 mt-1">Try clearing the search query, difficulty, or resource tab.</p>
            <button
              onClick={handleResetFilters}
              className="mt-4 rounded-lg border border-orange-500/30 bg-orange-500/10 px-4 py-2 text-xs font-medium text-orange-300 hover:bg-orange-500/20 transition-colors"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>

      {/* Notes Modal */}
      {editingProblem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
          <div className="w-full max-w-xl card-chai-elevated p-6 shadow-2xl border border-white/[0.12]">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-orange-400">Personal Pattern Debrief</span>
                <h3 className="text-base font-bold text-white mt-0.5">{editingProblem.title}</h3>
              </div>
              <span className="text-xs font-mono text-zinc-400">{editingProblem.difficulty}</span>
            </div>

            <div className="mt-4">
              <label className="block text-xs text-zinc-400 mb-2 font-medium">
                Intuition, Gotchas & Complexity Notes (Markdown supported):
              </label>
              <textarea
                rows={6}
                value={noteContent}
                onChange={e => setNoteContent(e.target.value)}
                placeholder="e.g. State transition dp[i] = dp[i-1] + ... Boundary condition where i == 0. Monotonic stack order: descending."
                className="w-full rounded-lg border border-white/[0.08] bg-[#121215] p-3 text-xs font-mono text-zinc-200 placeholder-zinc-600 focus:border-orange-500/40 focus:outline-hidden"
              />
            </div>

            <div className="mt-5 flex items-center justify-end gap-2.5 pt-4 border-t border-white/[0.08]">
              <button
                onClick={() => setEditingProblem(null)}
                className="rounded-lg border border-white/[0.08] px-4 py-2 text-xs font-medium text-zinc-400 hover:bg-white/[0.04]"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveNotes}
                className="rounded-lg bg-orange-500 hover:bg-orange-600 px-4 py-2 text-xs font-medium text-white transition-colors"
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
