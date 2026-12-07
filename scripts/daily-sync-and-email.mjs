import fs from "node:fs";
import path from "node:path";
import nodemailer from "nodemailer";

const root = process.cwd();
const curriculum = JSON.parse(
  fs.readFileSync(path.join(root, "data", "curriculum.json"), "utf-8")
);
const progressPath = path.join(root, "data", "progress.json");
const progress = JSON.parse(fs.readFileSync(progressPath, "utf-8"));

const siteUrl = (
  process.env.SITE_URL ||
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://dsa-daily-mastery.vercel.app"
).replace(/\/+$/, "");

const doneSet = new Set(progress.completedIds || []);
const problemsByDay = new Map();
for (const p of curriculum.problems) {
  const arr = problemsByDay.get(p.day) || [];
  arr.push(p);
  problemsByDay.set(p.day, arr);
}
for (const [, arr] of problemsByDay) {
  arr.sort((a, b) => a.slot - b.slot);
}

function getSuggestedDay() {
  for (let d = 1; d <= curriculum.meta.totalDays; d++) {
    const items = problemsByDay.get(d) || [];
    if (items.some((p) => !doneSet.has(p.id))) return d;
  }
  return curriculum.meta.totalDays;
}

const dayOverride = Number(process.env.DAY_OVERRIDE || "");
const activeDay =
  Number.isFinite(dayOverride) &&
  dayOverride >= 1 &&
  dayOverride <= curriculum.meta.totalDays
    ? dayOverride
    : getSuggestedDay();

const dayPlan = curriculum.days[activeDay - 1];
const dayProblems = problemsByDay.get(activeDay) || [];

const uniqueSolved = curriculum.problems.filter((p) => doneSet.has(p.id)).length;
const coreIds = new Set(
  curriculum.problems.filter((p) => p.topicId <= 5).map((p) => p.id)
);
const coreSolved = Array.from(coreIds).filter((id) => doneSet.has(id)).length;
const topicsCompleted = curriculum.topics.filter((t) =>
  t.problemIds.every((id) => doneSet.has(id))
).length;

const today = new Date().toISOString().slice(0, 10);

// 1. Update daily-logs/day-XX.md
const logsDir = path.join(root, "daily-logs");
fs.mkdirSync(logsDir, { recursive: true });
const dayFile = path.join(
  logsDir,
  `day-${String(activeDay).padStart(3, "0")}.md`
);
const dayLogContent = `# Day ${activeDay} (${dayPlan.phase}) — ${dayPlan.date} (Synced ${today})

**Language:** Python
**Topics:** ${dayPlan.topics.join(", ")}
**Checklist:** ${siteUrl}/?day=${activeDay}

## Today's ${dayProblems.length} Striver A2Z Problems

${dayProblems
  .map((p, idx) => {
    const idLabel = p.leetcodeId ? `LC #${p.leetcodeId}` : `A2Z #${p.id}`;
    return `- [${doneSet.has(p.id) ? "x" : " "}] **Problem #${idx + 1}** | [${p.title}](${p.url}) (${idLabel}, ${p.difficulty}, Step ${p.topicId}: ${p.topicName}) — ${p.whyImportant}\n  - **Python Tip:** ${p.pythonTip}`;
  })
  .join("\n")}

## Snapshot
- Full Striver A2Z Sheet: **${uniqueSolved} / ${curriculum.meta.uniqueProblems}**
- Phase 1 Foundations (Steps 1–5): **${coreSolved} / ${curriculum.meta.coreProblems}**
- Steps Completed: **${topicsCompleted} / ${curriculum.meta.totalTopics}**
`;
fs.writeFileSync(dayFile, dayLogContent, "utf-8");

// 2. Update LINKEDIN_POST.md
const corePct = Math.round((coreSolved / curriculum.meta.coreProblems) * 100);
const linkedinPost = [
  `🚀 Day ${activeDay} / ${curriculum.meta.totalDays} — Striver A2Z DSA in Python (${uniqueSolved} / ${curriculum.meta.uniqueProblems} solved)`,
  ``,
  `Today's Striver A2Z problems:`,
  ...dayProblems.map(
    (p) =>
      `${doneSet.has(p.id) ? "✅" : "🎯"} ${p.title} (${p.difficulty}) — Step ${p.topicId}: ${p.topicName}`
  ),
  ``,
  `📈 Phase 1 Foundations: ${coreSolved} / ${curriculum.meta.coreProblems} (${corePct}%)`,
  `🧩 Steps Completed: ${topicsCompleted} / ${curriculum.meta.totalTopics}`,
  ``,
  `GitHub Tracker: ${curriculum.meta.repoUrl}`,
  `Live Checklist: ${siteUrl}/?day=${activeDay}`,
  ``,
  `#DSA #Python #StriverA2Z #LeetCode #CodingPractice #DailyProgress`,
].join("\n");

fs.writeFileSync(
  path.join(root, "LINKEDIN_POST.md"),
  `# LinkedIn Striver A2Z (Python) Tracker\n\n> **Solved Count:** **${uniqueSolved} / ${curriculum.meta.uniqueProblems}** problems (**${coreSolved} / ${curriculum.meta.coreProblems}** in Phase 1 Foundations)\n> **Last Updated:** ${today}\n\n## Ready-to-Post Update (Day ${activeDay})\n\n\`\`\`text\n${linkedinPost}\n\`\`\`\n`,
  "utf-8"
);

// 3. Update PROGRESS.md
const topicTable = curriculum.topics
  .map((t) => {
    const solved = t.problemIds.filter((id) => doneSet.has(id)).length;
    const coreDone = t.coreIds.filter((id) => doneSet.has(id)).length;
    const status =
      solved === t.problemIds.length
        ? "Completed"
        : solved > 0
        ? "In Progress"
        : "Pending";
    return `| Step ${t.id}. ${t.name} | ${coreDone}/${t.coreIds.length} | ${solved}/${t.problemIds.length} | ${status} |`;
  })
  .join("\n");

fs.writeFileSync(
  path.join(root, "PROGRESS.md"),
  `# Striver A2Z DSA Progress Log (Python)\n\n- **Last Sync:** ${today}\n- **Start Date:** ${progress.startDate || curriculum.meta.startDate}\n- **Active Day:** Day ${activeDay} (${dayPlan.date})\n- **Full Striver A2Z Sheet:** ${uniqueSolved} / ${curriculum.meta.uniqueProblems}\n- **Phase 1 Foundations (Steps 1–5):** ${coreSolved} / ${curriculum.meta.coreProblems}\n- **Steps Completed:** ${topicsCompleted} / ${curriculum.meta.totalTopics}\n\n| Step | Core Preview | Total | Status |\n| --- | --- | --- | --- |\n${topicTable}\n`,
  "utf-8"
);

// 4. Send anti-spam reminder email if GMAIL_APP_PASSWORD is set
const gmailUser = (
  process.env.GMAIL_USER || curriculum.meta.recipientEmail
).trim();
const gmailPass = (process.env.GMAIL_APP_PASSWORD || "").trim();
const recipient = (
  process.env.RECIPIENT_EMAIL || curriculum.meta.recipientEmail
).trim();

if (gmailPass) {
  const checklistUrl = `${siteUrl}/?day=${activeDay}`;
  const subject = `Day ${String(activeDay).padStart(2, "0")} Striver A2Z (Python): ${dayProblems
    .map((p) => (p.leetcodeId ? `#${p.leetcodeId}` : p.title))
    .slice(0, 2)
    .join(", ")} (${dayPlan.topics[0]})`;

  const text = [
    `Hi Jitendra,`,
    ``,
    `Good morning! Here is your Day ${activeDay} of ${curriculum.meta.totalDays} (3-Month Sprint) Striver A2Z DSA (Python) plan (${dayPlan.phase}) — ${dayProblems.length} problems:`,
    `Scheduled Date: ${dayPlan.date}`,
    ``,
    ...dayProblems.map((p, idx) => {
      const idLabel = p.leetcodeId ? `LC #${p.leetcodeId}` : `A2Z #${p.id}`;
      return [
        `${idx + 1}. ${doneSet.has(p.id) ? "[Done]" : "[Todo]"} ${p.title} (${idLabel} | ${p.difficulty})`,
        `   Step ${p.topicId}: ${p.topicName} (${p.subStep})`,
        `   Why: ${p.whyImportant}`,
        `   Python Tip: ${p.pythonTip}`,
        `   Link (${p.platform}): ${p.url}`,
      ].join("\n");
    }),
    ``,
    `Progress: ${uniqueSolved}/${curriculum.meta.uniqueProblems} Total | ${coreSolved}/${curriculum.meta.coreProblems} Foundations`,
    ``,
    `Open today's checklist to tick off completed problems:`,
    checklistUrl,
  ].join("\n");

  const htmlRows = dayProblems
    .map((p, idx) => {
      const idLabel = p.leetcodeId ? `LC #${p.leetcodeId}` : `A2Z #${p.id}`;
      return `
      <tr>
        <td style="padding:14px 16px;border:1px solid #e2e8f0;border-radius:8px;background:#ffffff;">
          <div style="font-size:12px;color:#475569;margin-bottom:4px;">
            <strong>Problem #${idx + 1}</strong> &middot; Step ${p.topicId}: ${p.topicName} &middot; ${p.difficulty}
          </div>
          <div style="font-size:16px;font-weight:600;color:#0f172a;margin-bottom:4px;">
            ${p.title} <span style="font-size:12px;color:#64748b;">(${idLabel})</span>
          </div>
          <div style="font-size:13px;color:#334155;line-height:1.45;margin-bottom:8px;">
            ${p.whyImportant}
          </div>
          <div style="font-size:12px;color:#0369a1;background:#f0f9ff;padding:8px 10px;border-radius:6px;margin-bottom:10px;">
            <strong>Python Tip:</strong> ${p.pythonTip}
          </div>
          <a href="${p.url}" style="font-size:13px;font-weight:600;color:#2563eb;text-decoration:underline;">
            Solve on ${p.platform} &rarr;
          </a>
        </td>
      </tr>
      <tr><td style="height:10px;"></td></tr>`;
    })
    .join("");

  const html = `<!DOCTYPE html>
<html lang="en">
<body style="margin:0;padding:24px 12px;background:#f8fafc;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0f172a;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:10px;padding:24px;">
    <tr><td>
      <p style="margin:0 0 6px 0;font-size:12px;color:#475569;">Day ${activeDay} of ${curriculum.meta.totalDays} &middot; ${dayPlan.date} (${dayPlan.phase})</p>
      <h1 style="margin:0 0 12px 0;font-size:20px;color:#0f172a;">Today's Striver A2Z DSA (Python) Plan</h1>
      <p style="margin:0 0 18px 0;font-size:14px;line-height:1.5;color:#334155;">
        Hi Jitendra, solved so far: <strong>${uniqueSolved}/${curriculum.meta.uniqueProblems}</strong> total
        (${coreSolved}/${curriculum.meta.coreProblems} in Phase 1 Foundations).
      </p>
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0">${htmlRows}</table>
      <p style="margin:18px 0 8px 0;font-size:14px;line-height:1.5;color:#0f172a;">
        Open your Day ${activeDay} checklist to mark solved problems:<br />
        <a href="${checklistUrl}" style="color:#2563eb;font-weight:600;text-decoration:underline;">${checklistUrl}</a>
      </p>
      <p style="margin:0;font-size:12px;color:#64748b;border-top:1px solid #e2e8f0;padding-top:12px;">
        GitHub Tracker: <a href="${curriculum.meta.repoUrl}" style="color:#475569;">${curriculum.meta.repoUrl}</a>
      </p>
    </td></tr>
  </table>
</body>
</html>`;

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user: gmailUser, pass: gmailPass },
  });

  const info = await transporter.sendMail({
    from: `Jitendra Striver A2Z Tracker <${gmailUser}>`,
    to: recipient,
    replyTo: gmailUser,
    subject,
    text,
    html,
    headers: { "X-Entity-Ref-ID": `striver-a2z-day-${activeDay}` },
  });
  console.log("Email sent:", info.messageId);
  progress.lastEmailSent = { date: today, day: activeDay };
} else {
  console.log(
    "Skipped sending email (GMAIL_APP_PASSWORD not set). Updated markdown logs."
  );
}

progress.lastDailyPush = today;
fs.writeFileSync(progressPath, JSON.stringify(progress, null, 2) + "\n", "utf-8");
console.log(`Daily sync complete for Day ${activeDay} (${today}).`);
