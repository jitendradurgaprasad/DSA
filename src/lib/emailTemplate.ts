import {
  computeStats,
  curriculum,
  getDayPlan,
  getDayProblems,
} from "./curriculum";
import type { ProgressState } from "./types";

export interface FormattedReminderEmail {
  to: string;
  from: string;
  replyTo: string;
  subject: string;
  text: string;
  html: string;
  checklistUrl: string;
  day: number;
}

/**
 * Formats an anti-spam-compliant daily Striver A2Z (Python) email for Gmail.
 *
 * Key Gmail inbox-placement practices applied:
 * 1. Self-addressed authenticated SMTP (mjdp4317@gmail.com -> mjdp4317@gmail.com)
 *    so SPF, DKIM, and DMARC pass on Google's own servers.
 * 2. True multipart/alternative: complete, readable text/plain alongside clean HTML.
 * 3. High text-to-HTML ratio, zero tracking pixels, zero external images,
 *    zero spam trigger keywords or excessive capitalization/exclamation marks.
 * 4. Standard HTTPS links directly to LeetCode / takeUforward and your Vercel checklist.
 */
export function buildDailyReminderEmail(
  progress: ProgressState,
  dayOverride?: number,
  siteUrlInput?: string
): FormattedReminderEmail {
  const stats = computeStats(progress);
  const day = Math.max(
    1,
    Math.min(curriculum.meta.totalDays, dayOverride ?? stats.currentDay)
  );
  const dayPlan = getDayPlan(day);
  const problems = getDayProblems(day);
  const done = new Set(progress.completedIds);

  const siteUrl = (
    siteUrlInput ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://dsa-daily-mastery.vercel.app"
  ).replace(/\/+$/, "");

  const checklistUrl = `${siteUrl}/?day=${day}`;
  const recipient = curriculum.meta.recipientEmail;
  const sender = process.env.GMAIL_USER || recipient;

  const subject = `Day ${String(day).padStart(2, "0")} Striver A2Z (Python): ${problems
    .map((p) => (p.leetcodeId ? `#${p.leetcodeId}` : p.title))
    .slice(0, 2)
    .join(", ")} (${dayPlan.topics[0]})`;

  const plainLines = [
    `Hi Jitendra,`,
    ``,
    `Good morning! Here is your Day ${day} of ${curriculum.meta.totalDays} (3-Month Sprint) Striver A2Z DSA (Python) plan (${dayPlan.phase}) — ${problems.length} problems:`,
    `Scheduled Date: ${dayPlan.date}`,
    ``,
    ...problems.map((p, idx) => {
      const status = done.has(p.id) ? "[Done]" : "[Todo]";
      const idLabel = p.leetcodeId ? `LC #${p.leetcodeId}` : `A2Z #${p.id}`;
      return [
        `${idx + 1}. ${status} ${p.title} (${idLabel} | ${p.difficulty})`,
        `   Step ${p.topicId}: ${p.topicName} (${p.subStep})`,
        `   Why it matters: ${p.whyImportant}`,
        `   Python Tip: ${p.pythonTip}`,
        `   Practice (${p.platform}): ${p.url}`,
      ].join("\n");
    }),
    ``,
    `Progress summary:`,
    `- Full Striver A2Z Sheet: ${stats.uniqueSolved}/${stats.uniqueTotal} solved`,
    `- Phase 1 Foundations (Steps 1-5): ${stats.coreSolved}/${stats.coreTotal} solved`,
    `- Steps Completed: ${stats.topicsCompleted}/${stats.totalTopics}`,
    ``,
    `Open today's checklist to tick off completed problems, save Python notes, or review the Step Guide:`,
    `${checklistUrl}`,
    ``,
    `takeUforward Sheet: ${curriculum.meta.tufSheetUrl}`,
    `GitHub Repo: ${curriculum.meta.repoUrl}`,
  ];

  const text = plainLines.join("\n");

  const problemCardsHtml = problems
    .map((p, idx) => {
      const isDone = done.has(p.id);
      const diffColor =
        p.difficulty === "Easy"
          ? "#0f766e"
          : p.difficulty === "Medium"
          ? "#b45309"
          : "#be123c";
      const statusLabel = isDone ? "Completed" : `Problem #${idx + 1}`;
      const idLabel = p.leetcodeId ? `LC #${p.leetcodeId}` : `A2Z #${p.id}`;
      return `
        <tr>
          <td style="padding:14px 16px;border:1px solid #e2e8f0;border-radius:8px;background:#ffffff;">
            <div style="font-size:12px;color:#475569;margin-bottom:4px;">
              <strong>${statusLabel}</strong> &middot; Step ${p.topicId}: ${escapeHtml(p.topicName)} &middot;
              <span style="color:${diffColor};font-weight:600;">${p.difficulty}</span>
            </div>
            <div style="font-size:16px;font-weight:600;color:#0f172a;margin-bottom:4px;">
              ${escapeHtml(p.title)} <span style="font-size:12px;font-weight:500;color:#64748b;">(${idLabel})</span>
            </div>
            <div style="font-size:12px;color:#64748b;margin-bottom:8px;">
              ${escapeHtml(p.subStep)}
            </div>
            <div style="font-size:13px;color:#334155;line-height:1.45;margin-bottom:8px;">
              ${escapeHtml(p.whyImportant)}
            </div>
            <div style="font-size:12px;color:#0369a1;background:#f0f9ff;padding:8px 10px;border-radius:6px;margin-bottom:10px;">
              <strong>Python Tip:</strong> ${escapeHtml(p.pythonTip)}
            </div>
            <a href="${p.url}" style="display:inline-block;font-size:13px;font-weight:600;color:#2563eb;text-decoration:underline;">
              Solve on ${escapeHtml(p.platform)} &rarr;
            </a>
          </td>
        </tr>
        <tr><td style="height:10px;"></td></tr>`;
    })
    .join("");

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:24px 12px;background-color:#f8fafc;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0f172a;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background-color:#ffffff;border:1px solid #e2e8f0;border-radius:10px;padding:24px;">
    <tr>
      <td>
        <p style="margin:0 0 6px 0;font-size:12px;color:#475569;">
          Day ${day} of ${curriculum.meta.totalDays} &middot; ${escapeHtml(dayPlan.date)} &middot; ${escapeHtml(dayPlan.phase)}
        </p>
        <h1 style="margin:0 0 12px 0;font-size:20px;line-height:1.3;color:#0f172a;">
          Today's Striver A2Z DSA (Python) Plan
        </h1>
        <p style="margin:0 0 18px 0;font-size:14px;line-height:1.5;color:#334155;">
          Hi Jitendra, here are your ${problems.length} beginner-to-advanced problems for today.
          Solved so far: <strong>${stats.uniqueSolved}/${stats.uniqueTotal}</strong> across 18 Steps
          (${stats.coreSolved}/${stats.coreTotal} in Phase 1 Foundations).
        </p>

        <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
          ${problemCardsHtml}
        </table>

        <p style="margin:18px 0 8px 0;font-size:14px;line-height:1.5;color:#0f172a;">
          Open your Day ${day} checklist to mark solved problems:<br />
          <a href="${checklistUrl}" style="color:#2563eb;font-weight:600;text-decoration:underline;">${checklistUrl}</a>
        </p>

        <p style="margin:0;font-size:12px;line-height:1.5;color:#64748b;border-top:1px solid #e2e8f0;padding-top:12px;">
          Striver A2Z Sheet: <a href="${curriculum.meta.tufSheetUrl}" style="color:#475569;">takeUforward</a> &middot;
          GitHub Tracker: <a href="${curriculum.meta.repoUrl}" style="color:#475569;">${curriculum.meta.repoUrl}</a>
        </p>
      </td>
    </tr>
  </table>
</body>
</html>`;

  return {
    to: recipient,
    from: `Jitendra Striver A2Z Tracker <${sender}>`,
    replyTo: sender,
    subject,
    text,
    html,
    checklistUrl,
    day,
  };
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export const ANTI_SPAM_PRACTICES = [
  {
    title: "Self-Addressed Authenticated SMTP",
    detail:
      "Uses your own Gmail account (mjdp4317@gmail.com -> mjdp4317@gmail.com) via TLS App Password so SPF, DKIM, and DMARC pass natively on Google's servers.",
  },
  {
    title: "True Multipart (text/plain + minimal HTML)",
    detail:
      "Every email carries a full readable plain-text body alongside lightweight inline-styled HTML with a high text-to-markup ratio.",
  },
  {
    title: "Zero Marketing & Tracking Signals",
    detail:
      "No tracking pixels, no external remote images, no URL shorteners, and no promotional keywords or ALL-CAPS spam triggers.",
  },
  {
    title: "Deterministic Subject & Direct Links",
    detail:
      "Clean Striver A2Z Day-XX subject line and direct HTTPS links to LeetCode, takeUforward, and your Vercel checklist.",
  },
];
