import { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import type { Problem, DailyTask, Deadline, RevisionItem, UserStats, KaggleTier } from '../types';
import { INITIAL_PROBLEMS, INITIAL_TASKS, INITIAL_DEADLINES } from '../data/initialData';

const STORAGE_KEYS = {
  PROBLEMS: 'vantage_problems_v6',
  TASKS: 'vantage_tasks_v1',
  DEADLINES: 'vantage_deadlines_v1',
  REVISIONS: 'vantage_revisions_v6',
  STATS: 'vantage_stats_v1'
};

export function getTierFromXP(xp: number): KaggleTier {
  if (xp >= 5200) return 'Grandmaster';
  if (xp >= 3200) return 'Master';
  if (xp >= 1800) return 'Expert';
  if (xp >= 900) return 'Specialist';
  if (xp >= 350) return 'Contributor';
  return 'Novice';
}

export function getNextTierThreshold(xp: number): { nextTier: KaggleTier; targetXP: number } {
  if (xp >= 5200) return { nextTier: 'Grandmaster', targetXP: 7500 };
  if (xp >= 3200) return { nextTier: 'Grandmaster', targetXP: 5200 };
  if (xp >= 1800) return { nextTier: 'Master', targetXP: 3200 };
  if (xp >= 900) return { nextTier: 'Expert', targetXP: 1800 };
  if (xp >= 350) return { nextTier: 'Specialist', targetXP: 900 };
  return { nextTier: 'Contributor', targetXP: 350 };
}

export function useVantageStore() {
  const [problems, setProblems] = useState<Problem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.PROBLEMS);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0 && parsed[0].tags) {
          return parsed;
        }
      } catch (e) {
        console.error("Failed to parse saved problems", e);
      }
    }
    // Migration: check older localStorage keys (v5, v4, v3) to preserve user-marked solves & notes
    const oldKeys = ['vantage_problems_v5', 'vantage_problems_v4', 'vantage_problems_v3', 'vantage_problems_v2', 'vantage_problems_v1'];
    for (const key of oldKeys) {
      const oldSaved = localStorage.getItem(key);
      if (oldSaved) {
        try {
          const oldList = JSON.parse(oldSaved);
          if (Array.isArray(oldList)) {
            const statusMap = new Map<string, { status: Problem['status']; notes?: string }>();
            oldList.forEach((op: any) => {
              if (op.title && (op.status === 'solved' || op.status === 'revisit' || op.notes)) {
                statusMap.set(op.title.toLowerCase().trim(), { status: op.status, notes: op.notes });
              }
              if (op.id && (op.status === 'solved' || op.status === 'revisit' || op.notes)) {
                statusMap.set(op.id, { status: op.status, notes: op.notes });
              }
            });

            return INITIAL_PROBLEMS.map(p => {
              const matched = statusMap.get(p.id) || statusMap.get(p.title.toLowerCase().trim());
              if (matched) {
                return {
                  ...p,
                  status: matched.status || p.status,
                  notes: matched.notes !== undefined ? matched.notes : p.notes
                };
              }
              return p;
            });
          }
        } catch {
          // ignore error and continue
        }
      }
    }
    return INITIAL_PROBLEMS;
  });

  const [tasks, setTasks] = useState<DailyTask[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.TASKS);
    return saved ? JSON.parse(saved) : INITIAL_TASKS;
  });

  const [deadlines] = useState<Deadline[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.DEADLINES);
    return saved ? JSON.parse(saved) : INITIAL_DEADLINES;
  });

  const [revisions, setRevisions] = useState<RevisionItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.REVISIONS);
    if (saved) return JSON.parse(saved);
    // Initialize with problems currently marked 'revisit'
    return INITIAL_PROBLEMS.filter(p => p.status === 'revisit').map(p => ({
      id: `rev-${p.id}`,
      problemId: p.id,
      problemTitle: p.title,
      difficulty: p.difficulty,
      stage: 1,
      nextReviewDate: new Date(Date.now() + 3 * 86400000).toISOString().split('T')[0],
      addedDate: new Date().toISOString().split('T')[0],
      notes: p.notes,
      completed: false
    }));
  });

  const [stats, setStats] = useState<UserStats>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.STATS);
    if (saved) return JSON.parse(saved);

    // Initial calculation based on initial solved problems
    const initialXP = INITIAL_PROBLEMS.filter(p => p.status === 'solved').reduce((acc, p) => {
      const xpVal = p.difficulty === 'Easy' ? 15 : p.difficulty === 'Medium' ? 35 : 75;
      return acc + xpVal;
    }, 450); // plus base foundation bonus

    return {
      xp: initialXP,
      tier: getTierFromXP(initialXP),
      streak: 14,
      lastActiveDate: new Date().toISOString().split('T')[0],
      resilienceShields: 1,
      phase: 'bridge',
      targetDate: '2027-02-18'
    };
  });

  // Save changes to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PROBLEMS, JSON.stringify(problems));
  }, [problems]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.REVISIONS, JSON.stringify(revisions));
  }, [revisions]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(stats));
  }, [stats]);

  // Toggle problem status
  const cycleProblemStatus = (problemId: string) => {
    setProblems(prev =>
      prev.map(p => {
        if (p.id !== problemId) return p;

        let nextStatus: Problem['status'] = 'todo';
        if (p.status === 'todo') nextStatus = 'solved';
        else if (p.status === 'solved') nextStatus = 'revisit';
        else nextStatus = 'todo';

        // XP delta
        let xpDelta = 0;
        const baseXP = p.difficulty === 'Easy' ? 15 : p.difficulty === 'Medium' ? 35 : 75;

        if (nextStatus === 'solved') {
          xpDelta = baseXP;
          // Fire subtle confetti
          try {
            confetti({
              particleCount: 40,
              spread: 60,
              origin: { y: 0.8 },
              colors: ['#10b981', '#34d399', '#6ee7b7']
            });
          } catch {
            // ignore if not loaded
          }
        } else if (p.status === 'solved') {
          xpDelta = -baseXP;
        }

        if (xpDelta !== 0) {
          setStats(curr => {
            const newXP = Math.max(0, curr.xp + xpDelta);
            return {
              ...curr,
              xp: newXP,
              tier: getTierFromXP(newXP)
            };
          });
        }

        // Manage Revision queue
        if (nextStatus === 'revisit') {
          setRevisions(curr => {
            if (curr.some(r => r.problemId === p.id)) return curr;
            return [
              ...curr,
              {
                id: `rev-${p.id}-${Date.now()}`,
                problemId: p.id,
                problemTitle: p.title,
                difficulty: p.difficulty,
                stage: 1,
                nextReviewDate: new Date(Date.now() + 3 * 86400000).toISOString().split('T')[0],
                addedDate: new Date().toISOString().split('T')[0],
                notes: p.notes,
                completed: false
              }
            ];
          });
        }

        return {
          ...p,
          status: nextStatus,
          lastSolvedAt: nextStatus === 'solved' ? new Date().toISOString() : p.lastSolvedAt,
          solveCount: nextStatus === 'solved' ? (p.solveCount || 0) + 1 : p.solveCount
        };
      })
    );
  };

  const toggleTask = (taskId: string) => {
    setTasks(prev =>
      prev.map(t => (t.id === taskId ? { ...t, completed: !t.completed } : t))
    );
  };

  const addTask = (title: string, category: DailyTask['category'] = 'dsa_quota', priority: DailyTask['priority'] = 'normal') => {
    const newTask: DailyTask = {
      id: `task-${Date.now()}`,
      title,
      category,
      completed: false,
      priority,
      createdAt: new Date().toISOString().split('T')[0]
    };
    setTasks(prev => [newTask, ...prev]);
  };

  const deleteTask = (taskId: string) => {
    setTasks(prev => prev.filter(t => t.id !== taskId));
  };

  const saveProblemNotes = (problemId: string, notes: string) => {
    setProblems(prev => prev.map(p => (p.id === problemId ? { ...p, notes } : p)));
  };

  const retestRevision = (revisionId: string) => {
    setRevisions(prev =>
      prev.map(r => {
        if (r.id !== revisionId) return r;
        const nextStage = r.stage + 1;
        const intervalDays = nextStage === 2 ? 7 : nextStage === 3 ? 14 : 30;
        return {
          ...r,
          stage: nextStage,
          nextReviewDate: new Date(Date.now() + intervalDays * 86400000).toISOString().split('T')[0],
          completed: nextStage >= 4
        };
      })
    );
    // Award +20 Revision XP
    setStats(curr => {
      const newXP = curr.xp + 20;
      return {
        ...curr,
        xp: newXP,
        tier: getTierFromXP(newXP)
      };
    });
  };

  // Aggregated metrics
  const totalProblems = problems.length;
  const solvedProblems = problems.filter(p => p.status === 'solved');
  const revisitProblems = problems.filter(p => p.status === 'revisit');
  const todoProblems = problems.filter(p => p.status === 'todo');

  const easySolved = solvedProblems.filter(p => p.difficulty === 'Easy').length;
  const medSolved = solvedProblems.filter(p => p.difficulty === 'Medium').length;
  const hardSolved = solvedProblems.filter(p => p.difficulty === 'Hard').length;

  const totalEasy = problems.filter(p => p.difficulty === 'Easy').length;
  const totalMed = problems.filter(p => p.difficulty === 'Medium').length;
  const totalHard = problems.filter(p => p.difficulty === 'Hard').length;

  // Pace Math (Day 8 of 90-day plan)
  const currentDayNumber = 8;
  const expectedSolvesToday = currentDayNumber <= 14 ? currentDayNumber * 2 : 28 + (currentDayNumber - 14) * 3.2;
  const paceDelta = Math.round(solvedProblems.length - expectedSolvesToday);

  return {
    problems,
    tasks,
    deadlines,
    revisions,
    stats,
    cycleProblemStatus,
    toggleTask,
    addTask,
    deleteTask,
    saveProblemNotes,
    retestRevision,
    metrics: {
      totalProblems,
      solvedCount: solvedProblems.length,
      revisitCount: revisitProblems.length,
      todoCount: todoProblems.length,
      easySolved,
      medSolved,
      hardSolved,
      totalEasy,
      totalMed,
      totalHard,
      paceDelta,
      currentDayNumber
    }
  };
}
