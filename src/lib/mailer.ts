import nodemailer from "nodemailer";
import type { FormattedReminderEmail } from "./emailTemplate";

export function isMailerConfigured(): boolean {
  return Boolean(
    process.env.GMAIL_USER?.trim() && process.env.GMAIL_APP_PASSWORD?.trim()
  );
}

export async function sendFormattedEmail(
  email: FormattedReminderEmail
): Promise<{ sent: boolean; messageId?: string; error?: string }> {
  const user = process.env.GMAIL_USER?.trim();
  const pass = process.env.GMAIL_APP_PASSWORD?.trim();

  if (!user || !pass) {
    return {
      sent: false,
      error:
        "Missing GMAIL_USER or GMAIL_APP_PASSWORD environment variables. Add a 16-character Gmail App Password to enable live sending.",
    };
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user, pass },
  });

  const info = await transporter.sendMail({
    from: email.from,
    to: email.to,
    replyTo: email.replyTo,
    subject: email.subject,
    text: email.text,
    html: email.html,
    headers: {
      "X-Entity-Ref-ID": `striver-a2z-day-${email.day}`,
    },
  });

  return { sent: true, messageId: info.messageId };
}
