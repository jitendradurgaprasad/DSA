export type Difficulty = "Easy" | "Medium" | "Hard";

export interface ProblemEntry {
  key: string;
  id: number;
  leetcodeId: number | null;
  title: string;
  slug: string;
  url: string;
  tufUrl: string;
  platform: "LeetCode" | "takeUforward";
  difficulty: Difficulty;
  paid: boolean;
  topicId: number;
  topicName: string;
  subStep: string;
  phase: string;
  topicRank: number;
  globalRank: number;
  importanceScore: number;
  tier: "Core Must-Know" | "Deep Mastery";
  day: number;
  slot: number;
  scheduledDate: string;
  isCrossTopicDuplicate: boolean;
  isRevisit: boolean;
  whyImportant: string;
  patternCue: string;
  pythonTip: string;
}

export interface TopicInfo {
  id: number;
  name: string;
  shortName: string;
  phase: string;
  description: string;
  beginnerSummary: string;
  realWorldAnalogy: string;
  pythonToolkit: string[];
  pythonStarterCode: string;
  problemIds: number[];
  coreIds: number[];
}

export interface DayPlan {
  day: number;
  date: string;
  phase: string;
  title: string;
  topics: string[];
  problemKeys: string[];
}

export interface Curriculum {
  meta: {
    sheetName: string;
    language: string;
    startDate: string;
    endDate?: string;
    totalEntries: number;
    uniqueProblems: number;
    totalTopics: number;
    coreDays: number;
    coreProblems: number;
    totalDays: number;
    problemsPerDay: number;
    recipientEmail: string;
    repoUrl: string;
    tufSheetUrl: string;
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
  reviewIds: number[];
  completedAt: Record<string, string>;
  notes: Record<string, string>;
  linkedinPosts: LinkedInPostRecord[];
  lastDailyPush: string | null;
  lastEmailSent: { date: string; day: number } | null;
  reminderTime?: string;
}

export interface ComputedStats {
  uniqueSolved: number;
  uniqueTotal: number;
  coreSolved: number;
  coreTotal: number;
  reviewCount: number;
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
