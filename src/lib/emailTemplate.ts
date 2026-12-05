import { computeStats, curriculum, getDayPlan, getDayProblems } from "./curriculum";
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
 * Formats an anti-spam-compliant daily DSA email for Gmail.
 *
 * Key Gmail inbox-placement practices applied:
 * 1. Self-addressed authenticated SMTP (mjdp4317@gmail.com -> mjdp4317@gmail.com)
 *    so SPF, DKIM, and DMARC pass on Google's own servers.
 * 2. True multipart/alternative: complete, readable text/plain alongside clean HTML.
 * 3. High text-to-HTML ratio, zero tracking pixels, zero external images,
 *    zero spam trigger keywords or excessive capitalization/exclamation marks.
 * 4. Standard HTTPS links directly to leetcode.com and the deployed Vercel checklist.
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

  const subject = `Day ${String(day).padStart(2, "0")} DSA Plan: ${problems
    .map((p) => `#${p.id}`)
    .join(", ")} (${dayPlan.topics[0]})`;

  const plainLines = [
    `Hi Jitendra,`,
    ``,
    `Here is your Day ${day} DSA plan (${dayPlan.phase}) — 3 ranked problems for today:`,
    ``,
    ...problems.map((p, idx) => {
      const status = done.has(p.id) ? "[Done]" : "[Todo]";
      return [
        `${idx + 1}. ${status} #${p.id} ${p.title} (${p.difficulty})`,
        `   Topic: ${p.topicName} | Importance Rank: #${p.globalRank} (Topic Priority #${p.topicRank})`,
        `   Why it matters: ${p.whyImportant}`,
        `   LeetCode link: ${p.url}`,
      ].join("\n");
    }),
    ``,
    `Progress summary:`,
    `- 30-Day Core Sprint: ${stats.coreSolved}/${stats.coreTotal} solved`,
    `- Full Problem Bank: ${stats.uniqueSolved}/${stats.uniqueTotal} unique solved`,
    `- Topics Core Completed: ${stats.topicsCoreCompleted}/${stats.totalTopics}`,
    ``,
    `Once you finish a problem, open your checklist to tick it off and update your LinkedIn tracker:`,
    `${checklistUrl}`,
    ``,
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
      const statusLabel = isDone ? "Completed" : `Priority #${idx + 1}`;
      return `
        <tr>
          <td style="padding:14px 16px;border:1px solid #e2e8f0;border-radius:8px;background:#ffffff;">
            <div style="font-size:12px;color:#475569;margin-bottom:4px;">
              <strong>${statusLabel}</strong> &middot; ${escapeHtml(p.topicName)} &middot;
              <span style="color:${diffColor};font-weight:600;">${p.difficulty}</span>
              ${p.paid ? " &middot; LeetCode Premium" : ""}
            </div>
            <div style="font-size:16px;font-weight:600;color:#0f172a;margin-bottom:6px;">
              #${p.id}. ${escapeHtml(p.title)}
            </div>
            <div style="font-size:13px;color:#334155;line-height:1.45;margin-bottom:10px;">
              ${escapeHtml(p.whyImportant)}
            </div>
            <a href="${p.url}" style="display:inline-block;font-size:13px;font-weight:600;color:#2563eb;text-decoration:underline;">
              Solve #${p.id} on LeetCode &rarr;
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
<body style="margin:0;padding:0;background-color:#f8fafc;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0f172a;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f8fafc;padding:24px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background-color:#ffffff;border:1px solid #e2e8f0;border-radius:10px;padding:24px;">
          <tr>
            <td>
              <p style="margin:0 0 6px 0;font-size:12px;color:#475569;">
                Day ${day} of ${curriculum.meta.coreDays} (${escapeHtml(dayPlan.phase)})
              </p>
              <h1 style="margin:0 0 12px 0;font-size:20px;line-height:1.3;color:#0f172a;">
                Today's 3 Ranked DSA Problems
              </h1>
              <p style="margin:0 0 18px 0;font-size:14px;line-height:1.5;color:#334155;">
                Hi Jitendra, here are your 3 problems ordered by learning importance for today.
                Solved so far: <strong>${stats.uniqueSolved}/${stats.uniqueTotal}</strong> total
                (${stats.coreSolved}/${stats.coreTotal} in the 30-day core plan).
              </p>

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                ${problemCardsHtml}
              </table>

              <table role="presentation" cellspacing="0" cellpadding="0" style="margin:18px 0 16px 0;">
                <tr>
                  <td align="center" bgcolor="#0f172a" style="border-radius:8px;">
                    <a href="${checklistUrl}" style="display:inline-block;padding:12px 20px;font-size:14px;font-weight:600;color:#ffffff;text-decoration:none;">
                      Open Day ${day} Checklist &amp; Mark Done
                    </a>
                  </td>
                </tr>
              </table>

              <p style="margin:0;font-size:12px;line-height:1.5;color:#64748b;border-top:1px solid #e2e8f0;padding-top:12px;">
                Checklist URL: <a href="${checklistUrl}" style="color:#475569;">${checklistUrl}</a><br />
                GitHub Tracker: <a href="${curriculum.meta.repoUrl}" style="color:#475569;">${curriculum.meta.repoUrl}</a>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  return {
    to: recipient,
    from: `Jitendra DSA Tracker <${sender}>`,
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
      "Consistent informational subject (Day NN DSA Plan: #IDs) and direct leetcode.com + Vercel checklist URLs.",
  },
];
