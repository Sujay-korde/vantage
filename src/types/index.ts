export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export type ProblemStatus = 'todo' | 'solved' | 'revisit';

export type ProblemSource = 'Mazhar_Repo' | 'Striver_A2Z' | 'LeetCode_150' | 'Amazon_Top50';

export type KaggleTier = 'Novice' | 'Contributor' | 'Specialist' | 'Expert' | 'Master' | 'Grandmaster';

export interface Problem {
  id: string;
  title: string;
  stepId: string;
  stepTitle: string;
  subtopic: string;
  difficulty: Difficulty;
  source: ProblemSource;
  url: string;
  mazharPath?: string;
  status: ProblemStatus;
  isOverallTop50?: boolean;
  tags?: string[];
  notes?: string;
  lastSolvedAt?: string;
  solveCount?: number;
  timeSpentMins?: number;
}

export interface StepCategory {
  id: string;
  title: string;
  description: string;
  folderUrl?: string;
  subtopics: string[];
}

export interface DailyTask {
  id: string;
  title: string;
  category: 'academic_bridge' | 'dsa_quota' | 'core_cs';
  completed: boolean;
  priority: 'high' | 'normal';
  createdAt: string;
}

export interface Deadline {
  id: string;
  title: string;
  date: string;
  badge: string;
  type: 'academic' | 'transition' | 'target';
  daysLeft?: number;
}

export interface RevisionItem {
  id: string;
  problemId: string;
  problemTitle: string;
  difficulty: Difficulty;
  stage: number; // 1: 3 days, 2: 7 days, 3: 14 days, 4: Mastered
  nextReviewDate: string; // YYYY-MM-DD
  addedDate: string;
  notes?: string;
  completed: boolean;
}

export interface DayActivity {
  date: string; // YYYY-MM-DD
  count: number;
}

export interface UserStats {
  xp: number;
  tier: KaggleTier;
  streak: number;
  lastActiveDate: string;
  resilienceShields: number;
  phase: 'bridge' | 'lockdown';
  targetDate: string; // Target OA window
}

export type OpportunityType = 'hackathon' | 'competition' | 'workshop' | 'academic' | 'internship';
export type OpportunityPlatform = 'devfolio' | 'unstop' | 'kaggle' | 'hackerearth' | 'college' | 'google_form' | 'other';
export type OpportunityStage = 'registered' | 'round_1' | 'shortlisted' | 'finale' | 'completed';

export interface OpportunityItem {
  id: string;
  title: string;
  category: OpportunityType;
  platform: OpportunityPlatform;
  stage: OpportunityStage;
  stageLabel?: string;
  deadlineDate: string; // YYYY-MM-DD
  deadlineTime?: string; // HH:mm (e.g., "23:59")
  deadlineLabel?: string;
  eventDate?: string; // YYYY-MM-DD
  eventStartTime?: string; // HH:mm (e.g., "10:00")
  eventEndTime?: string; // HH:mm (e.g., "16:00")
  eventTimingLabel?: string; // e.g., "10:00 AM – 04:00 PM"
  teamName?: string;
  submissionUrl?: string;
  portalUrl?: string;
  notes?: string;
  priority?: 'high' | 'normal' | 'low';
  createdAt: string;
}
