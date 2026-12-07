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
        `${done.has(p.id) ? "✅" : "🎯"} ${p.title} (${p.difficulty}) — Step ${p.topicId}: ${p.topicName}`
    )
    .join("\n");

  if (style === "milestone") {
    return [
      `📊 Striver A2Z DSA (Python) Milestone: ${stats.uniqueSolved} / ${stats.uniqueTotal} Problems Solved (${totalPct}%)`,
      "",
      `Working from beginner to advanced across all 18 Steps of Striver's A2Z DSA Sheet in Python:`,
      `• Phase 1 Foundations (Steps 1–5): ${stats.coreSolved} / ${stats.coreTotal} (${corePct}%)`,
      `• Steps Completed: ${stats.topicsCompleted} / ${stats.totalTopics}`,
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
      `#DSA #Python #StriverA2Z #LeetCode #CodingInterview #100DaysOfCode`,
    ].join("\n");
  }

  if (style === "weekly") {
    const weekNum = Math.ceil(day / 7);
    return [
      `🗓️ Week ${weekNum} Striver A2Z (Python) Check-in — ${stats.uniqueSolved} Problems Solved!`,
      "",
      `Consistency beats intensity: 5 problems every morning on a 3-month (90-day) Python roadmap from basics to advanced graphs & DP.`,
      "",
      `Progress snapshot:`,
      `→ Full A2Z Sheet: ${stats.uniqueSolved}/${stats.uniqueTotal} (${totalPct}%)`,
      `→ Phase 1 Foundations: ${stats.coreSolved}/${stats.coreTotal} (${corePct}%)`,
      `→ Steps Completed: ${stats.topicsCompleted}/${stats.totalTopics}`,
      "",
      `Highlights from Day ${day}:`,
      problemLines,
      "",
      `What DSA pattern are you practicing in Python this week?`,
      `Repo: ${curriculum.meta.repoUrl}`,
      "",
      `#DataStructures #Algorithms #Python #StriverA2Z #Consistency`,
    ].join("\n");
  }

  return [
    `🚀 Day ${day} / ${curriculum.meta.totalDays} — Striver A2Z DSA in Python (${stats.uniqueSolved} / ${stats.uniqueTotal} solved)`,
    "",
    `Today's problems:`,
    problemLines,
    "",
    `📈 Phase 1 Foundations: ${stats.coreSolved} / ${stats.coreTotal} (${corePct}%)`,
    `🧩 Steps Completed: ${stats.topicsCompleted} / ${stats.totalTopics}`,
    `🔥 Streak: ${stats.streakDays} day${stats.streakDays === 1 ? "" : "s"}`,
    "",
    `Daily progress pushed to GitHub automatically: ${curriculum.meta.repoUrl}`,
    `Live checklist: ${siteUrl}/?day=${day}`,
    "",
    `#DSA #Python #StriverA2Z #LeetCode #CodingPractice #DailyProgress`,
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

  return `# LinkedIn Striver A2Z (Python) Tracker

> **Solved Count:** **${stats.uniqueSolved} / ${stats.uniqueTotal}** problems (**${stats.coreSolved} / ${stats.coreTotal}** in Phase 1 Foundations)
> **Steps Completed:** **${stats.topicsCompleted} / ${stats.totalTopics}**

## Ready-to-Post LinkedIn Update (Day ${stats.currentDay})

\`\`\`text
${post}
\`\`\`

## Post Log

| Date | Day | Foundations | Total Solved |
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
          : solved > 0
          ? "In Progress"
          : "Pending";
      return `| Step ${t.id}. ${t.name} | ${coreSolved}/${t.coreIds.length} | ${solved}/${t.problemIds.length} | ${status} |`;
    })
    .join("\n");

  return `# Striver A2Z DSA Progress Log (Python)

- **Start Date:** ${progress.startDate || curriculum.meta.startDate}
- **Full A2Z Sheet:** ${stats.uniqueSolved} / ${stats.uniqueTotal} problems solved
- **Phase 1 Foundations (Steps 1–5):** ${stats.coreSolved} / ${stats.coreTotal} solved
- **Steps Completed:** ${stats.topicsCompleted} / ${stats.totalTopics}
- **Difficulty Split:** Easy ${stats.easySolved} | Medium ${stats.mediumSolved} | Hard ${stats.hardSolved}
- **Current Streak:** ${stats.streakDays} day(s)
- **Active Day:** Day ${stats.currentDay}

## 18-Step Striver A2Z Breakdown

| Step | Core Preview | Total | Status |
| --- | --- | --- | --- |
${topicRows}
`;
}
