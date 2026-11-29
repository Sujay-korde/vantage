import { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import type { Problem, DailyTask, Deadline, RevisionItem, UserStats, KaggleTier, OpportunityItem } from '../types';
import { INITIAL_PROBLEMS, INITIAL_TASKS, INITIAL_DEADLINES, INITIAL_OPPORTUNITIES } from '../data/initialData';

const STORAGE_KEYS = {
  PROBLEMS: 'vantage_problems_v7',
  TASKS: 'vantage_tasks_v3',
  DEADLINES: 'vantage_deadlines_v1',
  REVISIONS: 'vantage_revisions_v7',
  STATS: 'vantage_stats_v2',
  OPPORTUNITIES: 'vantage_opportunities_v2'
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

    // Initial calculation based on initial solved problems (starts clean at 0)
    const initialXP = INITIAL_PROBLEMS.filter(p => p.status === 'solved').reduce((acc, p) => {
      const xpVal = p.difficulty === 'Easy' ? 15 : p.difficulty === 'Medium' ? 35 : 75;
      return acc + xpVal;
    }, 0);

    return {
      xp: initialXP,
      tier: getTierFromXP(initialXP),
      streak: 0,
      lastActiveDate: new Date().toISOString().split('T')[0],
      resilienceShields: 1,
      phase: 'bridge',
      targetDate: '2027-02-18'
    };
  });

  const [opportunities, setOpportunities] = useState<OpportunityItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.OPPORTUNITIES);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      } catch (e) {
        console.error("Failed to parse saved opportunities", e);
      }
    }
    const v1Saved = localStorage.getItem('vantage_opportunities_v1');
    if (v1Saved) {
      try {
        const v1List = JSON.parse(v1Saved);
        if (Array.isArray(v1List)) {
          const initialIds = new Set(INITIAL_OPPORTUNITIES.map(o => o.id));
          const customItems = v1List.filter((item: any) => !initialIds.has(item.id));
          return [...INITIAL_OPPORTUNITIES, ...customItems];
        }
      } catch {
        // ignore
      }
    }
    return INITIAL_OPPORTUNITIES;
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

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.OPPORTUNITIES, JSON.stringify(opportunities));
  }, [opportunities]);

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

  // Opportunity / Launchpad Actions
  const addOpportunity = (opp: Omit<OpportunityItem, 'id' | 'createdAt'>) => {
    const newItem: OpportunityItem = {
      ...opp,
      id: `opp-${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0]
    };
    setOpportunities(prev => [newItem, ...prev]);
    confetti({ particleCount: 25, spread: 50, origin: { y: 0.8 } });
  };

  const updateOpportunity = (id: string, updates: Partial<OpportunityItem>) => {
    setOpportunities(prev => prev.map(o => o.id === id ? { ...o, ...updates } : o));
  };

  const deleteOpportunity = (id: string) => {
    setOpportunities(prev => prev.filter(o => o.id !== id));
  };

  const cycleOpportunityStage = (id: string) => {
    setOpportunities(prev => prev.map(o => {
      if (o.id !== id) return o;
      const stages: OpportunityItem['stage'][] = ['registered', 'round_1', 'shortlisted', 'finale', 'completed'];
      const currentIdx = stages.indexOf(o.stage);
      const nextStage = stages[(currentIdx + 1) % stages.length];
      if (nextStage === 'completed') {
        confetti({ particleCount: 40, spread: 70, origin: { y: 0.7 } });
      }
      return { ...o, stage: nextStage };
    }));
  };

  const smartParseSnippet = (text: string): Partial<OpportunityItem> => {
    const lower = text.toLowerCase();
    
    // Detect platform
    let platform: OpportunityItem['platform'] = 'other';
    if (lower.includes('devfolio')) platform = 'devfolio';
    else if (lower.includes('unstop')) platform = 'unstop';
    else if (lower.includes('kaggle')) platform = 'kaggle';
    else if (lower.includes('hackerearth')) platform = 'hackerearth';
    else if (lower.includes('vit') || lower.includes('college') || lower.includes('exam') || lower.includes('viva') || lower.includes('lab')) platform = 'college';
    else if (lower.includes('google form') || lower.includes('forms.gle')) platform = 'google_form';

    // Detect category
    let category: OpportunityItem['category'] = 'hackathon';
    if (lower.includes('kaggle') || lower.includes('contest') || lower.includes('codeforces') || lower.includes('competition') || lower.includes('codevita')) {
      category = 'competition';
    } else if (lower.includes('lab') || lower.includes('viva') || lower.includes('practical') || lower.includes('journal') || lower.includes('assignment')) {
      category = 'academic';
    } else if (lower.includes('workshop') || lower.includes('conference') || lower.includes('webinar') || lower.includes('summit') || lower.includes('meetup')) {
      category = 'workshop';
    } else if (lower.includes('intern') || lower.includes('hiring') || lower.includes('job') || lower.includes('oa') || lower.includes('assessment')) {
      category = 'internship';
    }

    // Try extracting date (e.g. 2026-12-15 or Dec 15 or 15 Dec or 15/12/2026)
    let deadlineDate = new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0];
    const isoMatch = text.match(/\b(202[5-7]-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\d|3[01]))\b/);
    if (isoMatch) {
      deadlineDate = isoMatch[1];
    } else {
      const monthNames = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
      for (let m = 0; m < monthNames.length; m++) {
        const regex = new RegExp(`(${monthNames[m]}[a-z]*)\\s+(\\d{1,2})(?:st|nd|rd|th)?,?\\s*(202[5-7])?`, 'i');
        const match = text.match(regex);
        if (match) {
          const day = parseInt(match[2], 10);
          const year = match[3] ? parseInt(match[3], 10) : 2026;
          const monthStr = String(m + 1).padStart(2, '0');
          const dayStr = String(day).padStart(2, '0');
          deadlineDate = `${year}-${monthStr}-${dayStr}`;
          break;
        }
      }
    }

    // Extract times if mentioned (e.g. "10:00 AM - 1:00 PM" or "8:00 PM")
    let eventTimingLabel: string | undefined;
    let deadlineTime: string | undefined;

    const timeRangeMatch = text.match(/(\b\d{1,2}(?::\d{2})?\s*(?:am|pm)?)\s*(?:to|-|–)\s*(\d{1,2}(?::\d{2})?\s*(?:am|pm)\b)/i);
    if (timeRangeMatch) {
      eventTimingLabel = `${timeRangeMatch[1].trim()} – ${timeRangeMatch[2].trim()}`;
    } else {
      const singleTimeMatch = text.match(/\b(\d{1,2}(?::\d{2})?\s*(?:am|pm))\b/i);
      if (singleTimeMatch) {
        deadlineTime = singleTimeMatch[1].trim();
      }
    }

    // Extract first line or clean title
    const firstLine = text.trim().split('\n')[0].replace(/^(subject|fwd|re|reminder):\s*/i, '').trim();
    const title = firstLine.length > 5 && firstLine.length < 80 ? firstLine : 'New Application';

    return {
      title,
      platform,
      category,
      deadlineDate,
      deadlineTime,
      eventTimingLabel,
      stage: 'registered',
      priority: lower.includes('urgent') || lower.includes('immediate') || lower.includes('exam') ? 'high' : 'normal'
    };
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

  // Pace Math (starts clean at baseline 0)
  const currentDayNumber = 1;
  const paceDelta = solvedProblems.length;

  return {
    problems,
    tasks,
    deadlines,
    revisions,
    stats,
    opportunities,
    cycleProblemStatus,
    toggleTask,
    addTask,
    deleteTask,
    saveProblemNotes,
    retestRevision,
    addOpportunity,
    updateOpportunity,
    deleteOpportunity,
    cycleOpportunityStage,
    smartParseSnippet,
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
