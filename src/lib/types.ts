export type Difficulty = "Easy" | "Medium" | "Hard";

export interface ProblemEntry {
  key: string;
  id: number;
  title: string;
  slug: string;
  url: string;
  difficulty: Difficulty;
  paid: boolean;
  topicId: number;
  topicName: string;
  topicRank: number;
  globalRank: number;
  importanceScore: number;
  tier: "Core Must-Know" | "Deep Mastery";
  day: number;
  slot: number;
  isCrossTopicDuplicate: boolean;
  isRevisit: boolean;
  whyImportant: string;
  patternCue: string;
}

export interface TopicInfo {
  id: number;
  name: string;
  description: string;
  problemIds: number[];
  coreIds: number[];
}

export interface DayPlan {
  day: number;
  phase: "30-Day Core Sprint" | "Extended Mastery";
  title: string;
  topics: string[];
  problemKeys: string[];
}

export interface Curriculum {
  meta: {
    totalEntries: number;
    uniqueProblems: number;
    totalTopics: number;
    coreDays: number;
    coreProblems: number;
    totalDays: number;
    problemsPerDay: number;
    recipientEmail: string;
    repoUrl: string;
  };
  topics: TopicInfo[];
  days: DayPlan[];
  problems: ProblemEntry[];
}

export interface LinkedInPostRecord {
  date: string;
  solvedCount: number;
  coreSolvedCount: number;
  day: number;
  snippet: string;
}

export interface ProgressState {
  startDate: string;
  completedIds: number[];
  completedAt: Record<string, string>;
  notes: Record<string, string>;
  linkedinPosts: LinkedInPostRecord[];
  lastDailyPush: string | null;
  lastEmailSent: { date: string; day: number } | null;
}

export interface ComputedStats {
  uniqueSolved: number;
  uniqueTotal: number;
  coreSolved: number;
  coreTotal: number;
  topicsStarted: number;
  topicsCompleted: number;
  topicsCoreCompleted: number;
  totalTopics: number;
  streakDays: number;
  currentDay: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
}
