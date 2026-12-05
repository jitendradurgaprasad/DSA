import { NextRequest, NextResponse } from "next/server";
import { buildDailyReminderEmail } from "@/lib/emailTemplate";
import { readProgress, writeProgress } from "@/lib/githubSync";
import { sendFormattedEmail } from "@/lib/mailer";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET?.trim();
  if (secret) {
    const auth = req.headers.get("authorization");
    if (auth !== `Bearer ${secret}`) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  }

  const { progress } = await readProgress();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || req.nextUrl.origin;
  const email = buildDailyReminderEmail(progress, undefined, siteUrl);
  const mailResult = await sendFormattedEmail(email);

  const today = new Date().toISOString().slice(0, 10);
  const updated = {
    ...progress,
    lastDailyPush: today,
    lastEmailSent: mailResult.sent
      ? { date: today, day: email.day }
      : progress.lastEmailSent,
  };

  const syncResult = await writeProgress(
    updated,
    `chore(daily): Day ${email.day} sync (${today})`,
    siteUrl
  );

  return NextResponse.json({
    ok: true,
    day: email.day,
    mailResult,
    syncResult,
  });
}
