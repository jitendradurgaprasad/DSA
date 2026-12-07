import rawCurriculum from "../../data/curriculum.json";
import type {
  ComputedStats,
  Curriculum,
  DayPlan,
  ProblemEntry,
  ProgressState,
} from "./types";

export const curriculum = rawCurriculum as Curriculum;

const problemByKey = new Map<string, ProblemEntry>(
  curriculum.problems.map((p) => [p.key, p])
);

const problemsByDay = new Map<number, ProblemEntry[]>();
for (const p of curriculum.problems) {
  const arr = problemsByDay.get(p.day) ?? [];
  arr.push(p);
  problemsByDay.set(p.day, arr);
}
for (const [, arr] of problemsByDay) {
  arr.sort((a, b) => a.slot - b.slot);
}

export function getDayPlan(day: number): DayPlan {
  const clamped = Math.max(1, Math.min(curriculum.meta.totalDays, day));
  return curriculum.days[clamped - 1];
}

export function getDayProblems(day: number): ProblemEntry[] {
  const clamped = Math.max(1, Math.min(curriculum.meta.totalDays, day));
  return problemsByDay.get(clamped) ?? [];
}

export function getProblemByKey(key: string): ProblemEntry | undefined {
  return problemByKey.get(key);
}

export function getTopicProblems(topicId: number): ProblemEntry[] {
  return curriculum.problems
    .filter((p) => p.topicId === topicId)
    .sort((a, b) => a.topicRank - b.topicRank);
}

export function getSuggestedDay(progress: ProgressState): number {
  const done = new Set(progress.completedIds);
  for (let d = 1; d <= curriculum.meta.totalDays; d++) {
    const items = getDayProblems(d);
    if (items.some((p) => !done.has(p.id))) {
      return d;
    }
  }
  return curriculum.meta.totalDays;
}

export function computeStreak(completedAt: Record<string, string>): number {
  const dates = Array.from(
    new Set(
      Object.values(completedAt)
        .filter(Boolean)
        .map((iso) => iso.slice(0, 10))
    )
  ).sort((a, b) => b.localeCompare(a));

  if (dates.length === 0) return 0;

  const today = new Date().toISOString().slice(0, 10);
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);

  if (dates[0] !== today && dates[0] !== yesterday) {
    return 0;
  }

  let streak = 1;
  for (let i = 1; i < dates.length; i++) {
    const prev = new Date(dates[i - 1] + "T00:00:00Z").getTime();
    const curr = new Date(dates[i] + "T00:00:00Z").getTime();
    if (Math.round((prev - curr) / 86400000) === 1) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
}

export function computeStats(progress: ProgressState): ComputedStats {
  const done = new Set(progress.completedIds);

  const uniqueMap = new Map<number, ProblemEntry>();
  for (const p of curriculum.problems) {
    if (!uniqueMap.has(p.id)) uniqueMap.set(p.id, p);
  }

  let uniqueSolved = 0;
  let easySolved = 0;
  let mediumSolved = 0;
  let hardSolved = 0;

  for (const [id, p] of uniqueMap) {
    if (done.has(id)) {
      uniqueSolved++;
      if (p.difficulty === "Easy") easySolved++;
      else if (p.difficulty === "Medium") mediumSolved++;
      else hardSolved++;
    }
  }

  const coreIds = new Set(
    curriculum.problems.filter((p) => p.topicId <= 5).map((p) => p.id)
  );
  let coreSolved = 0;
  for (const id of coreIds) {
    if (done.has(id)) coreSolved++;
  }

  let topicsStarted = 0;
  let topicsCompleted = 0;
  let topicsCoreCompleted = 0;

  for (const t of curriculum.topics) {
    const solvedInTopic = t.problemIds.filter((id) => done.has(id)).length;
    if (solvedInTopic > 0) topicsStarted++;
    if (solvedInTopic === t.problemIds.length) topicsCompleted++;
    if (t.coreIds.every((id) => done.has(id))) topicsCoreCompleted++;
  }

  return {
    uniqueSolved,
    uniqueTotal: curriculum.meta.uniqueProblems,
    coreSolved,
    coreTotal: curriculum.meta.coreProblems,
    reviewCount: (progress.reviewIds || []).length,
    topicsStarted,
    topicsCompleted,
    topicsCoreCompleted,
    totalTopics: curriculum.meta.totalTopics,
    streakDays: computeStreak(progress.completedAt),
    currentDay: getSuggestedDay(progress),
    easySolved,
    mediumSolved,
    hardSolved,
  };
}

export const DEFAULT_PROGRESS: ProgressState = {
  startDate: "2026-12-08",
  completedIds: [],
  reviewIds: [],
  completedAt: {},
  notes: {},
  linkedinPosts: [],
  lastDailyPush: null,
  lastEmailSent: null,
  reminderTime: "07:00",
};
