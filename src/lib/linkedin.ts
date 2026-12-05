import { computeStats, curriculum, getDayProblems } from "./curriculum";
import type { ProgressState } from "./types";

export type LinkedInTemplateStyle = "daily" | "milestone" | "weekly";

export function generateLinkedInPost(
  progress: ProgressState,
  day: number,
  style: LinkedInTemplateStyle = "daily",
  siteUrl = "https://dsa-daily-mastery.vercel.app"
): string {
  const stats = computeStats(progress);
  const done = new Set(progress.completedIds);
  const dayProblems = getDayProblems(day);
  const solvedToday = dayProblems.filter((p) => done.has(p.id));
  const listForPost = solvedToday.length > 0 ? solvedToday : dayProblems;
  const corePct = Math.round((stats.coreSolved / stats.coreTotal) * 100);
  const totalPct = Math.round((stats.uniqueSolved / stats.uniqueTotal) * 100);

  const problemLines = listForPost
    .map(
      (p) =>
        `${done.has(p.id) ? "✅" : "🎯"} #${p.id} ${p.title} (${p.difficulty}) — ${p.topicName}`
    )
    .join("\n");

  if (style === "milestone") {
    return [
      `📊 DSA Mastery Milestone Update: ${stats.uniqueSolved} / ${stats.uniqueTotal} Problems Solved (${totalPct}%)`,
      "",
      `I am working through a structured 30-day sprint covering all 27 DSA patterns (3 ranked problems/day):`,
      `• 30-Day Core Progress: ${stats.coreSolved} / ${stats.coreTotal} (${corePct}%)`,
      `• Topics Covered: ${stats.topicsCoreCompleted} / ${stats.totalTopics} core topics completed`,
      `• Breakdown: ${stats.easySolved} Easy | ${stats.mediumSolved} Medium | ${stats.hardSolved} Hard`,
      `• Current Streak: ${stats.streakDays} day${stats.streakDays === 1 ? "" : "s"}`,
      "",
      `Latest focus (Day ${day}):`,
      problemLines,
      "",
      `Tracking every commit & daily log openly:`,
      `🔗 Repo: ${curriculum.meta.repoUrl}`,
      `🌐 Live Tracker: ${siteUrl}`,
      "",
      `#DSA #LeetCode #CodingInterview #ProblemSolving #100DaysOfCode #SoftwareEngineering`,
    ].join("\n");
  }

  if (style === "weekly") {
    const weekNum = Math.ceil(day / 7);
    return [
      `🗓️ Week ${weekNum} DSA Check-in — ${stats.uniqueSolved} Problems Solved!`,
      "",
      `Consistency beats intensity: 3 prioritized problems every single day across 27 core topics.`,
      "",
      `Progress snapshot:`,
      `→ Core 30-Day Sprint: ${stats.coreSolved}/${stats.coreTotal} (${corePct}%)`,
      `→ Overall Problem Bank: ${stats.uniqueSolved}/${stats.uniqueTotal} (${totalPct}%)`,
      `→ Topics Mastered (Core): ${stats.topicsCoreCompleted}/${stats.totalTopics}`,
      "",
      `Highlights from Day ${day}:`,
      problemLines,
      "",
      `What pattern are you practicing this week?`,
      `Repo: ${curriculum.meta.repoUrl}`,
      "",
      `#DataStructures #Algorithms #LeetCode #InterviewPrep #Consistency`,
    ].join("\n");
  }

  return [
    `🚀 Day ${day} / 30 — Daily DSA Tracker (${stats.uniqueSolved} / ${stats.uniqueTotal} solved)`,
    "",
    `Today's 3 ranked LeetCode problems:`,
    problemLines,
    "",
    `📈 30-Day Core Sprint: ${stats.coreSolved} / ${stats.coreTotal} (${corePct}%)`,
    `🧩 Topics Completed: ${stats.topicsCoreCompleted} / ${stats.totalTopics}`,
    `🔥 Streak: ${stats.streakDays} day${stats.streakDays === 1 ? "" : "s"}`,
    "",
    `Daily progress pushed to GitHub automatically: ${curriculum.meta.repoUrl}`,
    `Live checklist: ${siteUrl}/?day=${day}`,
    "",
    `#DSA #LeetCode #CodingPractice #SoftwareEngineering #DailyProgress`,
  ].join("\n");
}

export function buildLinkedInMarkdown(
  progress: ProgressState,
  siteUrl = "https://dsa-daily-mastery.vercel.app"
): string {
  const stats = computeStats(progress);
  const post = generateLinkedInPost(progress, stats.currentDay, "daily", siteUrl);
  const historyRows =
    progress.linkedinPosts.length > 0
      ? progress.linkedinPosts
          .slice(-10)
          .reverse()
          .map(
            (r) =>
              `| ${r.date} | Day ${r.day} | ${r.coreSolvedCount}/${stats.coreTotal} | ${r.solvedCount}/${stats.uniqueTotal} |`
          )
          .join("\n")
      : "| _No posts logged yet_ | - | - | - |";

  return `# LinkedIn DSA Progress Tracker

> **Solved Count:** **${stats.uniqueSolved} / ${stats.uniqueTotal}** unique problems (**${stats.coreSolved} / ${stats.coreTotal}** in 30-Day Core Sprint)
> **Topics Core-Completed:** **${stats.topicsCoreCompleted} / ${stats.totalTopics}**

## Ready-to-Post LinkedIn Update (Day ${stats.currentDay})

\`\`\`text
${post}
\`\`\`

## Post Log

| Date | Day | Core Solved | Total Solved |
| --- | --- | --- | --- |
${historyRows}
`;
}

export function buildProgressMarkdown(progress: ProgressState): string {
  const stats = computeStats(progress);
  const done = new Set(progress.completedIds);

  const topicRows = curriculum.topics
    .map((t) => {
      const solved = t.problemIds.filter((id) => done.has(id)).length;
      const coreSolved = t.coreIds.filter((id) => done.has(id)).length;
      const status =
        solved === t.problemIds.length
          ? "Completed"
          : coreSolved === t.coreIds.length
          ? "Core Done"
          : solved > 0
          ? "In Progress"
          : "Pending";
      return `| ${t.id}. ${t.name} | ${coreSolved}/${t.coreIds.length} | ${solved}/${t.problemIds.length} | ${status} |`;
    })
    .join("\n");

  return `# DSA Progress Log

- **30-Day Core Sprint:** ${stats.coreSolved} / ${stats.coreTotal} solved
- **Full Problem Bank:** ${stats.uniqueSolved} / ${stats.uniqueTotal} unique problems solved
- **Topics Core-Completed:** ${stats.topicsCoreCompleted} / ${stats.totalTopics}
- **Difficulty Split:** Easy ${stats.easySolved} | Medium ${stats.mediumSolved} | Hard ${stats.hardSolved}
- **Current Streak:** ${stats.streakDays} day(s)
- **Active Day:** Day ${stats.currentDay}

## Topic Breakdown

| Topic | 30-Day Core | Total (6/topic) | Status |
| --- | --- | --- | --- |
${topicRows}
`;
}
