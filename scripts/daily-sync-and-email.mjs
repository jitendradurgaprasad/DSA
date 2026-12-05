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

const uniqueMap = new Map();
for (const p of curriculum.problems) {
  if (!uniqueMap.has(p.id)) uniqueMap.set(p.id, p);
}
const uniqueSolved = Array.from(uniqueMap.keys()).filter((id) =>
  doneSet.has(id)
).length;
const coreIds = new Set(
  curriculum.problems.filter((p) => p.day <= 30).map((p) => p.id)
);
const coreSolved = Array.from(coreIds).filter((id) => doneSet.has(id)).length;
const topicsCoreCompleted = curriculum.topics.filter((t) =>
  t.coreIds.every((id) => doneSet.has(id))
).length;

const today = new Date().toISOString().slice(0, 10);

// 1. Update daily-logs/day-XX.md
const logsDir = path.join(root, "daily-logs");
fs.mkdirSync(logsDir, { recursive: true });
const dayFile = path.join(
  logsDir,
  `day-${String(activeDay).padStart(2, "0")}.md`
);
const dayLogContent = `# Day ${activeDay} (${dayPlan.phase}) — ${today}

**Topics:** ${dayPlan.topics.join(", ")}
**Checklist:** ${siteUrl}/?day=${activeDay}

## Today's 3 Ranked Problems

${dayProblems
  .map(
    (p, idx) =>
      `- [${doneSet.has(p.id) ? "x" : " "}] **Priority #${idx + 1}** | [#${p.id} ${p.title}](${p.url}) (${p.difficulty}, ${p.topicName}) — ${p.whyImportant}`
  )
  .join("\n")}

## Snapshot
- 30-Day Core Sprint: **${coreSolved} / ${curriculum.meta.coreProblems}**
- Full Bank: **${uniqueSolved} / ${curriculum.meta.uniqueProblems}**
- Core Topics Completed: **${topicsCoreCompleted} / ${curriculum.meta.totalTopics}**
`;
fs.writeFileSync(dayFile, dayLogContent, "utf-8");

// 2. Update LINKEDIN_POST.md
const corePct = Math.round((coreSolved / curriculum.meta.coreProblems) * 100);
const linkedinPost = [
  `🚀 Day ${activeDay} / 30 — Daily DSA Tracker (${uniqueSolved} / ${curriculum.meta.uniqueProblems} solved)`,
  ``,
  `Today's 3 ranked LeetCode problems:`,
  ...dayProblems.map(
    (p) =>
      `${doneSet.has(p.id) ? "✅" : "🎯"} #${p.id} ${p.title} (${p.difficulty}) — ${p.topicName}`
  ),
  ``,
  `📈 30-Day Core Sprint: ${coreSolved} / ${curriculum.meta.coreProblems} (${corePct}%)`,
  `🧩 Topics Core Completed: ${topicsCoreCompleted} / ${curriculum.meta.totalTopics}`,
  ``,
  `GitHub Tracker: ${curriculum.meta.repoUrl}`,
  `Live Checklist: ${siteUrl}/?day=${activeDay}`,
  ``,
  `#DSA #LeetCode #CodingPractice #SoftwareEngineering #DailyProgress`,
].join("\n");

fs.writeFileSync(
  path.join(root, "LINKEDIN_POST.md"),
  `# LinkedIn DSA Progress Tracker\n\n> **Solved Count:** **${uniqueSolved} / ${curriculum.meta.uniqueProblems}** unique problems (**${coreSolved} / ${curriculum.meta.coreProblems}** in 30-Day Core Sprint)\n> **Last Updated:** ${today}\n\n## Ready-to-Post Update (Day ${activeDay})\n\n\`\`\`text\n${linkedinPost}\n\`\`\`\n`,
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
        : coreDone === t.coreIds.length
        ? "Core Done"
        : solved > 0
        ? "In Progress"
        : "Pending";
    return `| ${t.id}. ${t.name} | ${coreDone}/${t.coreIds.length} | ${solved}/${t.problemIds.length} | ${status} |`;
  })
  .join("\n");

fs.writeFileSync(
  path.join(root, "PROGRESS.md"),
  `# DSA Progress Log\n\n- **Last Sync:** ${today}\n- **Active Day:** Day ${activeDay}\n- **30-Day Core Sprint:** ${coreSolved} / ${curriculum.meta.coreProblems}\n- **Total Bank:** ${uniqueSolved} / ${curriculum.meta.uniqueProblems} unique\n- **Core Topics Completed:** ${topicsCoreCompleted} / ${curriculum.meta.totalTopics}\n\n| Topic | 30-Day Core | Total | Status |\n| --- | --- | --- | --- |\n${topicTable}\n`,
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
  const subject = `Day ${String(activeDay).padStart(2, "0")} DSA Plan: ${dayProblems
    .map((p) => `#${p.id}`)
    .join(", ")} (${dayPlan.topics[0]})`;

  const text = [
    `Hi Jitendra,`,
    ``,
    `Here is your Day ${activeDay} DSA plan (${dayPlan.phase}) — 3 ranked problems for today:`,
    ``,
    ...dayProblems.map((p, idx) =>
      [
        `${idx + 1}. ${doneSet.has(p.id) ? "[Done]" : "[Todo]"} #${p.id} ${p.title} (${p.difficulty})`,
        `   Topic: ${p.topicName} | Rank #${p.globalRank}`,
        `   Why: ${p.whyImportant}`,
        `   Link: ${p.url}`,
      ].join("\n")
    ),
    ``,
    `Progress: ${coreSolved}/${curriculum.meta.coreProblems} (30-Day Core) | ${uniqueSolved}/${curriculum.meta.uniqueProblems} Total`,
    ``,
    `Open today's checklist to tick off completed problems and update your LinkedIn tracker:`,
    checklistUrl,
  ].join("\n");

  const htmlRows = dayProblems
    .map(
      (p, idx) => `
      <tr>
        <td style="padding:14px 16px;border:1px solid #e2e8f0;border-radius:8px;background:#ffffff;">
          <div style="font-size:12px;color:#475569;margin-bottom:4px;">
            <strong>Priority #${idx + 1}</strong> &middot; ${p.topicName} &middot; ${p.difficulty}
          </div>
          <div style="font-size:16px;font-weight:600;color:#0f172a;margin-bottom:6px;">
            #${p.id}. ${p.title}
          </div>
          <div style="font-size:13px;color:#334155;line-height:1.45;margin-bottom:10px;">
            ${p.whyImportant}
          </div>
          <a href="${p.url}" style="font-size:13px;font-weight:600;color:#2563eb;text-decoration:underline;">
            Solve #${p.id} on LeetCode &rarr;
          </a>
        </td>
      </tr>
      <tr><td style="height:10px;"></td></tr>`
    )
    .join("");

  const html = `<!DOCTYPE html>
<html lang="en">
<body style="margin:0;padding:24px 12px;background:#f8fafc;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0f172a;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:10px;padding:24px;">
    <tr><td>
      <p style="margin:0 0 6px 0;font-size:12px;color:#475569;">Day ${activeDay} of ${curriculum.meta.coreDays} (${dayPlan.phase})</p>
      <h1 style="margin:0 0 12px 0;font-size:20px;color:#0f172a;">Today's 3 Ranked DSA Problems</h1>
      <p style="margin:0 0 18px 0;font-size:14px;line-height:1.5;color:#334155;">
        Hi Jitendra, solved so far: <strong>${uniqueSolved}/${curriculum.meta.uniqueProblems}</strong> total
        (${coreSolved}/${curriculum.meta.coreProblems} in 30-day core).
      </p>
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0">${htmlRows}</table>
      <table role="presentation" cellspacing="0" cellpadding="0" style="margin:18px 0 16px 0;">
        <tr><td align="center" bgcolor="#0f172a" style="border-radius:8px;">
          <a href="${checklistUrl}" style="display:inline-block;padding:12px 20px;font-size:14px;font-weight:600;color:#ffffff;text-decoration:none;">
            Open Day ${activeDay} Checklist &amp; Mark Done
          </a>
        </td></tr>
      </table>
      <p style="margin:0;font-size:12px;color:#64748b;border-top:1px solid #e2e8f0;padding-top:12px;">
        Checklist: <a href="${checklistUrl}" style="color:#475569;">${checklistUrl}</a>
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
    from: `Jitendra DSA Tracker <${gmailUser}>`,
    to: recipient,
    replyTo: gmailUser,
    subject,
    text,
    html,
    headers: { "X-Entity-Ref-ID": `dsa-day-${activeDay}` },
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
