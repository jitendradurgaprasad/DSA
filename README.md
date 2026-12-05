# DSA 30-Day Mastery Tracker

Structured daily DSA tracker for **27 core topics (162 topic entries / 161 unique LeetCode problems)**, ranked in order of importance to learn at **3 problems/day**.

- **30-Day Core Sprint (Days 1–30, 90 Problems):** Covers **all 27 topics** with the highest-ROI free LeetCode problems in 1 month.
- **Extended Mastery (Days 31–54, 72 Slots):** Completes every remaining problem in the 162-problem bank.
- **Daily GitHub Sync & Email Reminder:** Automated via `.github/workflows/daily-dsa-reminder.yml` + Vercel API routes, sending clean anti-spam emails to `mjdp4317@gmail.com` with a direct button to open today's checklist.
- **LinkedIn Progress Tracker:** Live solved counter + ready-to-share LinkedIn post drafts synced in [`LINKEDIN_POST.md`](./LINKEDIN_POST.md).

## Environment Variables (Vercel & GitHub Secrets)

| Variable | Where | Purpose |
| --- | --- | --- |
| `GMAIL_USER` | GitHub Secret & Vercel Env | `mjdp4317@gmail.com` |
| `GMAIL_APP_PASSWORD` | GitHub Secret & Vercel Env | 16-char Google App Password (enables authenticated TLS SMTP so emails bypass spam) |
| `RECIPIENT_EMAIL` | Vercel Env | `mjdp4317@gmail.com` |
| `NEXT_PUBLIC_SITE_URL` | Vercel Env & GitHub Var (`SITE_URL`) | Live Vercel deployment URL |
| `GITHUB_TOKEN` | Vercel Env | Personal Access Token (`repo` scope) so checking boxes on the website commits directly to `data/progress.json` |
| `CRON_SECRET` | Vercel Env | Optional bearer secret for `/api/cron/daily` |

## Local Development

```bash
npm install
npm run dev
```
