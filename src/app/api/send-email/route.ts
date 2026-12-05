import { NextRequest, NextResponse } from "next/server";
import { buildDailyReminderEmail } from "@/lib/emailTemplate";
import { readProgress, writeProgress } from "@/lib/githubSync";
import { isMailerConfigured, sendFormattedEmail } from "@/lib/mailer";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const dayParam = req.nextUrl.searchParams.get("day");
  const day = dayParam ? Number(dayParam) : undefined;
  const { progress } = await readProgress();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || req.nextUrl.origin;
  const email = buildDailyReminderEmail(
    progress,
    Number.isFinite(day) ? day : undefined,
    siteUrl
  );
  return NextResponse.json({
    email,
    mailerConfigured: isMailerConfigured(),
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json().catch(() => ({}))) as {
      day?: number;
      siteUrl?: string;
    };
    const { progress } = await readProgress();
    const siteUrl =
      body.siteUrl || process.env.NEXT_PUBLIC_SITE_URL || req.nextUrl.origin;
    const email = buildDailyReminderEmail(progress, body.day, siteUrl);

    const res = await sendFormattedEmail(email);
    if (!res.sent) {
      return NextResponse.json(
        { ok: false, error: res.error, email },
        { status: 400 }
      );
    }

    const updated = {
      ...progress,
      lastEmailSent: {
        date: new Date().toISOString().slice(0, 10),
        day: email.day,
      },
    };
    await writeProgress(
      updated,
      `chore(email): sent Day ${email.day} DSA reminder to ${email.to}`,
      siteUrl
    );

    return NextResponse.json({
      ok: true,
      messageId: res.messageId,
      to: email.to,
      day: email.day,
      subject: email.subject,
    });
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        error: err instanceof Error ? err.message : "Email send failed",
      },
      { status: 500 }
    );
  }
}
