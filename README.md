# Striver's A2Z DSA Mastery Tracker (Python Edition)

Complete beginner-to-advanced daily tracker for **Striver's A2Z DSA Sheet** (**456 problems across all 18 Steps**), customized for **Python** on a **3-Month (90-Day) Schedule** (`2026-12-08` → `2027-03-07`, 5 problems/day for Days 1–84 and 6/day for Days 85–90).

- **Beginner DSA Topic Guide (18 Steps):** Understand what every DSA topic is, real-world analogies, and the exact Python built-ins (`collections`, `heapq`, `bisect`, `functools.lru_cache`) before starting Day 1.
- **4 Phases / 18 Steps:** Foundations (Steps 1–5) → Core Data Structures & Recursion (Steps 6–12) → Trees, Graphs & DP (Steps 13–16) → Tries & Advanced Strings (Steps 17–18).
- **Daily GitHub Sync & Email Reminder:** Automated via `.github/workflows/daily-dsa-reminder.yml` + Vercel `/api/cron/daily` at **07:00 AM IST**, sending clean anti-spam Gmail reminders with Python tips to `mjdp4317@gmail.com`.
- **Browser Desktop Notifications:** One-click desktop notification permissions + custom daily reminder time check right inside the web app.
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
