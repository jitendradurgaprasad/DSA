"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Award,
  Bell,
  Bookmark,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  Code2,
  Compass,
  Copy,
  ExternalLink,
  Flame,
  Github,
  Layers,
  Lightbulb,
  Linkedin,
  Mail,
  RefreshCw,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Target,
} from "lucide-react";
import {
  computeStats,
  curriculum,
  DEFAULT_PROGRESS,
  getDayPlan,
  getDayProblems,
} from "@/lib/curriculum";
import {
  ANTI_SPAM_PRACTICES,
  buildDailyReminderEmail,
} from "@/lib/emailTemplate";
import {
  generateLinkedInPost,
  type LinkedInTemplateStyle,
} from "@/lib/linkedin";
import type { ProblemEntry, ProgressState } from "@/lib/types";

type TabId = "today" | "guide" | "topics" | "schedule" | "linkedin" | "automation";

const STORAGE_KEY = "striver-a2z-python-progress-v2";
const NOTIF_LAST_FIRED_KEY = "striver-a2z-last-notif-date";

const PHASES = [
  "all",
  "Phase 1: Foundations",
  "Phase 2: Core Data Structures & Recursion",
  "Phase 3: Trees, Graphs & Dynamic Programming",
  "Phase 4: Tries & Advanced Strings",
] as const;

interface Props {
  initialProgress: ProgressState;
  initialGitHubConfigured: boolean;
  initialMailerConfigured: boolean;
  initialSiteUrl: string;
}

export default function DsaDashboard({
  initialProgress,
  initialGitHubConfigured,
  initialMailerConfigured,
  initialSiteUrl,
}: Props) {
  const searchParams = useSearchParams();
  const [progress, setProgress] = useState<ProgressState>(initialProgress);
  const [activeTab, setActiveTab] = useState<TabId>("today");
  const [selectedDay, setSelectedDay] = useState<number>(() =>
    computeStats(initialProgress).currentDay
  );
  const [revealedHints, setRevealedHints] = useState<Record<string, boolean>>({});
  const [syncStatus, setSyncStatus] = useState<
    "idle" | "saving" | "synced" | "local-only" | "error"
  >(initialGitHubConfigured ? "synced" : "local-only");
  const [githubConfigured, setGithubConfigured] = useState(
    initialGitHubConfigured
  );
  const [mailerConfigured, setMailerConfigured] = useState(
    initialMailerConfigured
  );
  const [siteUrl, setSiteUrl] = useState(initialSiteUrl);

  // Guide state
  const [guidePhase, setGuidePhase] = useState<string>("all");
  const [expandedStepIds, setExpandedStepIds] = useState<Record<number, boolean>>({
    1: true,
    2: true,
    3: true,
  });
  const [copiedCodeStep, setCopiedCodeStep] = useState<number | null>(null);

  // Schedule & Sheet filters
  const [schedulePhase, setSchedulePhase] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [topicFilter, setTopicFilter] = useState<number | "all">("all");
  const [diffFilter, setDiffFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<
    "all" | "todo" | "done" | "review"
  >("all");

  // LinkedIn composer state
  const [linkedinStyle, setLinkedinStyle] =
    useState<LinkedInTemplateStyle>("daily");
  const [customLinkedinDraft, setCustomLinkedinDraft] = useState<string>("");
  const [copiedLinkedin, setCopiedLinkedin] = useState(false);

  // Email & Desktop Notification state
  const [emailPreviewMode, setEmailPreviewMode] = useState<"html" | "text">(
    "html"
  );
  const [sendingEmail, setSendingEmail] = useState(false);
  const [emailFeedback, setEmailFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);
  const [notifPermission, setNotifPermission] = useState<
    NotificationPermission | "unsupported"
  >("default");
  const [notifFeedback, setNotifFeedback] = useState<string | null>(null);

  // Hydrate from localStorage + URL query (?day=N, ?tab=guide) + /api/health
  useEffect(() => {
    if (typeof window !== "undefined") {
      setSiteUrl(window.location.origin);
      if ("Notification" in window) {
        setNotifPermission(window.Notification.permission);
      } else {
        setNotifPermission("unsupported");
      }

      const cached = window.localStorage.getItem(STORAGE_KEY);
      if (cached) {
        try {
          const parsed = JSON.parse(cached) as ProgressState;
          if (
            (parsed.completedIds?.length ?? 0) >=
            (initialProgress.completedIds?.length ?? 0)
          ) {
            setProgress({ ...DEFAULT_PROGRESS, ...parsed });
          }
        } catch {
          // ignore malformed cache
        }
      }
    }

    const dayParam = searchParams.get("day");
    if (dayParam) {
      const parsedDay = Number(dayParam);
      if (
        Number.isFinite(parsedDay) &&
        parsedDay >= 1 &&
        parsedDay <= curriculum.meta.totalDays
      ) {
        setSelectedDay(parsedDay);
        setActiveTab("today");
      }
    }

    const tabParam = searchParams.get("tab") as TabId | null;
    if (
      tabParam &&
      ["today", "guide", "topics", "schedule", "linkedin", "automation"].includes(
        tabParam
      )
    ) {
      setActiveTab(tabParam);
    }

    fetch("/api/health")
      .then((r) => r.json())
      .then((h) => {
        if (typeof h.githubSyncConfigured === "boolean") {
          setGithubConfigured(h.githubSyncConfigured);
        }
        if (typeof h.mailerConfigured === "boolean") {
          setMailerConfigured(h.mailerConfigured);
        }
      })
      .catch(() => {});
  }, [searchParams, initialProgress.completedIds.length]);

  const stats = useMemo(() => computeStats(progress), [progress]);
  const doneSet = useMemo(
    () => new Set(progress.completedIds),
    [progress.completedIds]
  );
  const reviewSet = useMemo(
    () => new Set(progress.reviewIds || []),
    [progress.reviewIds]
  );

  // In-browser scheduled reminder check (fires once per day at reminderTime when tab is open)
  useEffect(() => {
    if (
      typeof window === "undefined" ||
      !("Notification" in window) ||
      window.Notification.permission !== "granted"
    ) {
      return;
    }

    const checkReminder = () => {
      const targetTime = progress.reminderTime || "07:00";
      const now = new Date();
      const todayIso = now.toISOString().slice(0, 10);
      const hhmm = `${String(now.getHours()).padStart(2, "0")}:${String(
        now.getMinutes()
      ).padStart(2, "0")}`;
      const lastFired = window.localStorage.getItem(NOTIF_LAST_FIRED_KEY);
      if (hhmm >= targetTime && lastFired !== todayIso) {
        const todaysProblems = getDayProblems(stats.currentDay);
        new window.Notification(
          `Striver A2Z Day ${stats.currentDay} (Python)`,
          {
            body: `Today's ${todaysProblems.length} problems: ${todaysProblems
              .map((p) => p.title)
              .join(" • ")}`,
          }
        );
        window.localStorage.setItem(NOTIF_LAST_FIRED_KEY, todayIso);
      }
    };

    checkReminder();
    const timer = window.setInterval(checkReminder, 60_000);
    return () => window.clearInterval(timer);
  }, [progress.reminderTime, stats.currentDay]);

  const dayPlan = useMemo(() => getDayPlan(selectedDay), [selectedDay]);
  const dayProblems = useMemo(() => getDayProblems(selectedDay), [selectedDay]);

  const generatedLinkedinPost = useMemo(
    () => generateLinkedInPost(progress, selectedDay, linkedinStyle, siteUrl),
    [progress, selectedDay, linkedinStyle, siteUrl]
  );

  useEffect(() => {
    setCustomLinkedinDraft(generatedLinkedinPost);
  }, [generatedLinkedinPost]);

  const emailPreview = useMemo(
    () => buildDailyReminderEmail(progress, selectedDay, siteUrl),
    [progress, selectedDay, siteUrl]
  );

  async function persistProgress(next: ProgressState, commitMessage?: string) {
    setProgress(next);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    }

    setSyncStatus("saving");
    try {
      const res = await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ progress: next, commitMessage }),
      });
      const data = await res.json();
      if (res.ok && data.syncedToGitHub) {
        setSyncStatus("synced");
      } else if (res.ok) {
        setSyncStatus("local-only");
      } else {
        setSyncStatus("error");
      }
    } catch {
      setSyncStatus("local-only");
    }
  }

  function toggleProblem(problem: ProblemEntry) {
    const exists = doneSet.has(problem.id);
    const nextIds = exists
      ? progress.completedIds.filter((id) => id !== problem.id)
      : [...progress.completedIds, problem.id];
    const nextCompletedAt = { ...progress.completedAt };
    if (exists) {
      delete nextCompletedAt[String(problem.id)];
    } else {
      nextCompletedAt[String(problem.id)] = new Date().toISOString();
    }
    const next: ProgressState = {
      ...progress,
      completedIds: nextIds,
      completedAt: nextCompletedAt,
    };
    const actionWord = exists ? "uncheck" : "solve";
    persistProgress(
      next,
      `chore(striver): ${actionWord} ${problem.title} (${nextIds.length}/${curriculum.meta.uniqueProblems})`
    );
  }

  function toggleReview(problem: ProblemEntry) {
    const current = progress.reviewIds || [];
    const exists = current.includes(problem.id);
    const nextReview = exists
      ? current.filter((id) => id !== problem.id)
      : [...current, problem.id];
    const next: ProgressState = { ...progress, reviewIds: nextReview };
    persistProgress(
      next,
      `chore(revision): ${exists ? "unmark" : "bookmark"} ${problem.title}`
    );
  }

  function updateProblemNote(problemId: number, value: string) {
    const next: ProgressState = {
      ...progress,
      notes: { ...progress.notes, [String(problemId)]: value },
    };
    setProgress(next);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    }
  }

  async function saveNotesToServer() {
    await persistProgress(
      progress,
      `docs(notes): update Python notes (${progress.completedIds.length} solved)`
    );
  }

  async function logLinkedInPost() {
    const today = new Date().toISOString().slice(0, 10);
    const next: ProgressState = {
      ...progress,
      linkedinPosts: [
        ...progress.linkedinPosts,
        {
          date: today,
          solvedCount: stats.uniqueSolved,
          coreSolvedCount: stats.coreSolved,
          day: selectedDay,
          snippet: customLinkedinDraft.slice(0, 120),
        },
      ],
    };
    await persistProgress(
      next,
      `docs(linkedin): log post at ${stats.uniqueSolved} solved (Day ${selectedDay})`
    );
  }

  async function handleCopyLinkedIn() {
    await navigator.clipboard.writeText(customLinkedinDraft);
    setCopiedLinkedin(true);
    setTimeout(() => setCopiedLinkedin(false), 2000);
  }

  async function handleCopyStarterCode(stepId: number, code: string) {
    await navigator.clipboard.writeText(code);
    setCopiedCodeStep(stepId);
    setTimeout(() => setCopiedCodeStep(null), 1800);
  }

  async function handleEnableNotifications() {
    if (typeof window === "undefined" || !("Notification" in window)) {
      setNotifPermission("unsupported");
      setNotifFeedback("Desktop notifications are not supported in this browser.");
      return;
    }
    const perm = await window.Notification.requestPermission();
    setNotifPermission(perm);
    if (perm === "granted") {
      setNotifFeedback(
        `Desktop notifications enabled! Scheduled daily at ${
          progress.reminderTime || "07:00"
        }.`
      );
      new window.Notification("Striver A2Z (Python) Reminders Active", {
        body: `Day 1 starts tomorrow (${curriculum.meta.startDate}). You're all set!`,
      });
    } else {
      setNotifFeedback(
        "Notification permission was denied. Allow notifications in your browser site settings if you want desktop popups."
      );
    }
  }

  function handleTestNotification() {
    if (
      typeof window === "undefined" ||
      !("Notification" in window) ||
      window.Notification.permission !== "granted"
    ) {
      setNotifFeedback("Enable browser notifications first.");
      return;
    }
    const items = getDayProblems(selectedDay);
    new window.Notification(
      `Striver A2Z Day ${selectedDay} (${dayPlan.date})`,
      {
        body: items.map((p, idx) => `${idx + 1}. ${p.title}`).join(" | "),
      }
    );
    setNotifFeedback(`Sent test desktop notification for Day ${selectedDay}.`);
  }

  async function handleSendTestEmail() {
    setSendingEmail(true);
    setEmailFeedback(null);
    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ day: selectedDay, siteUrl }),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        setEmailFeedback({
          ok: true,
          message: `Sent Day ${data.day} Striver A2Z reminder to ${data.to} (Message ID: ${data.messageId})`,
        });
      } else {
        setEmailFeedback({
          ok: false,
          message:
            data.error ||
            "Could not send email. Configure GMAIL_APP_PASSWORD in Vercel or GitHub Secrets.",
        });
      }
    } catch (err) {
      setEmailFeedback({
        ok: false,
        message: err instanceof Error ? err.message : "Network error",
      });
    } finally {
      setSendingEmail(false);
    }
  }

  const filteredTopics = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return curriculum.topics
      .filter((t) => topicFilter === "all" || t.id === topicFilter)
      .map((t) => {
        const problems = curriculum.problems
          .filter((p) => p.topicId === t.id)
          .sort((a, b) => a.topicRank - b.topicRank)
          .filter((p) => {
            if (diffFilter !== "all" && p.difficulty !== diffFilter)
              return false;
            if (statusFilter === "done" && !doneSet.has(p.id)) return false;
            if (statusFilter === "todo" && doneSet.has(p.id)) return false;
            if (statusFilter === "review" && !reviewSet.has(p.id)) return false;
            if (q) {
              const hay =
                `${p.id} ${p.leetcodeId ?? ""} ${p.title} ${p.topicName} ${p.subStep} ${p.pythonTip}`.toLowerCase();
              if (!hay.includes(q)) return false;
            }
            return true;
          });
        return { topic: t, problems };
      })
      .filter((g) => g.problems.length > 0);
  }, [topicFilter, diffFilter, statusFilter, searchQuery, doneSet, reviewSet]);

  const filteredGuideSteps = useMemo(() => {
    if (guidePhase === "all") return curriculum.topics;
    return curriculum.topics.filter((t) => t.phase === guidePhase);
  }, [guidePhase]);

  const corePct = Math.round((stats.coreSolved / stats.coreTotal) * 100);
  const totalPct = Math.round((stats.uniqueSolved / stats.uniqueTotal) * 100);
  const linkedinShareUrl = `https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(
    customLinkedinDraft
  )}`;

  const todayIso = new Date().toISOString().slice(0, 10);
  const startsTomorrow = todayIso < curriculum.meta.startDate;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Top Header */}
      <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 ring-1 ring-emerald-400/30">
              <Code2 className="h-5 w-5 text-emerald-400" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-base font-bold tracking-tight text-white sm:text-lg">
                  Striver A2Z DSA Tracker
                </h1>
                <span className="rounded-full bg-sky-500/15 px-2.5 py-0.5 text-xs font-semibold text-sky-300 ring-1 ring-sky-500/30">
                  Python Edition
                </span>
                <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium text-emerald-300 ring-1 ring-emerald-500/30">
                  3-Month Plan (5–6 / Day)
                </span>
              </div>
              <p className="text-xs text-slate-400">
                18 Steps &middot; {curriculum.meta.uniqueProblems} Problems &middot;{" "}
                {curriculum.meta.totalDays} Days ({curriculum.meta.startDate} &rarr;{" "}
                {curriculum.meta.endDate ?? "2027-03-07"})
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium ring-1 ${
                syncStatus === "synced"
                  ? "bg-emerald-500/10 text-emerald-300 ring-emerald-500/30"
                  : syncStatus === "saving"
                  ? "bg-amber-500/10 text-amber-300 ring-amber-500/30"
                  : "bg-slate-800/80 text-slate-300 ring-slate-700"
              }`}
            >
              <Github className="h-3.5 w-3.5" />
              {syncStatus === "saving"
                ? "Syncing..."
                : syncStatus === "synced"
                ? "GitHub Synced"
                : githubConfigured
                ? "Sync Ready"
                : "Local Cache (Add GITHUB_TOKEN for live sync)"}
            </span>

            <button
              onClick={() =>
                persistProgress(
                  progress,
                  `chore(manual-sync): ${stats.uniqueSolved}/${stats.uniqueTotal} Striver A2Z solved`
                )
              }
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-200 ring-1 ring-slate-700 transition hover:bg-slate-700"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Sync Now
            </button>

            <a
              href={curriculum.meta.tufSheetUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-300 ring-1 ring-slate-700 transition hover:text-white"
            >
              TUF Sheet <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
        {/* Tomorrow Kickoff Banner */}
        {startsTomorrow && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-sky-500/35 bg-gradient-to-r from-sky-950/60 via-slate-900 to-emerald-950/40 p-4">
            <div className="flex items-start gap-3">
              <Compass className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" />
              <div>
                <p className="text-sm font-semibold text-white">
                  Kickoff Tomorrow Morning ({curriculum.meta.startDate} at{" "}
                  {progress.reminderTime || "07:00"} AM IST)
                </p>
                <p className="mt-0.5 text-xs text-slate-300">
                  Today is your orientation day! Browse the{" "}
                  <strong className="text-sky-300">DSA Beginner Guide</strong> to
                  see what all 18 Steps cover in Python, then enable reminders in{" "}
                  <strong className="text-emerald-300">
                    Reminders &amp; Notifications
                  </strong>
                  .
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setActiveTab("guide")}
                className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500 px-3.5 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400"
              >
                <Compass className="h-3.5 w-3.5" />
                Explore 18-Step DSA Guide
              </button>
              <button
                onClick={() => setActiveTab("automation")}
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-800 px-3.5 py-2 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-500/30 hover:bg-slate-700"
              >
                <Bell className="h-3.5 w-3.5" />
                Setup Reminders
              </button>
            </div>
          </div>
        )}

        {/* KPI Telemetry Row */}
        <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Full Striver A2Z Sheet</span>
              <Award className="h-4 w-4 text-emerald-400" />
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-2xl font-bold text-white">
                {stats.uniqueSolved}
              </span>
              <span className="text-sm text-slate-400">
                / {stats.uniqueTotal} ({totalPct}%)
              </span>
            </div>
            <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all"
                style={{ width: `${totalPct}%` }}
              />
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Phase 1: Foundations (Steps 1–5)</span>
              <Layers className="h-4 w-4 text-sky-400" />
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-2xl font-bold text-white">
                {stats.coreSolved}
              </span>
              <span className="text-sm text-slate-400">
                / {stats.coreTotal} ({corePct}%)
              </span>
            </div>
            <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-sky-500 transition-all"
                style={{ width: `${corePct}%` }}
              />
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Steps &amp; Revision Queue</span>
              <BookOpen className="h-4 w-4 text-violet-400" />
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-2xl font-bold text-white">
                {stats.topicsCompleted}
              </span>
              <span className="text-sm text-slate-400">
                / {stats.totalTopics} steps done
              </span>
            </div>
            <p className="mt-2 text-xs text-slate-400">
              E {stats.easySolved} &middot; M {stats.mediumSolved} &middot; H{" "}
              {stats.hardSolved} &middot; {stats.reviewCount} bookmarked
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Streak &amp; Active Day</span>
              <Flame className="h-4 w-4 text-amber-400" />
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-2xl font-bold text-white">
                Day {stats.currentDay}
              </span>
              <span className="text-sm text-amber-300">
                &middot; {stats.streakDays}d streak
              </span>
            </div>
            <p className="mt-2 text-xs text-slate-400">
              Daily Email &rarr; {curriculum.meta.recipientEmail}
            </p>
          </div>
        </section>

        {/* Navigation Tabs */}
        <nav className="flex flex-wrap gap-2 border-b border-slate-800 pb-3">
          {(
            [
              { id: "today", label: "Today's Mission", icon: Target },
              { id: "guide", label: "DSA Beginner Guide (Today)", icon: Compass },
              {
                id: "topics",
                label: `Striver A2Z Sheet (${curriculum.meta.uniqueProblems})`,
                icon: BookOpen,
              },
              {
                id: "schedule",
                label: `${curriculum.meta.totalDays}-Day Roadmap`,
                icon: Calendar,
              },
              { id: "linkedin", label: "LinkedIn Tracker", icon: Linkedin },
              {
                id: "automation",
                label: "Reminders & Notifications",
                icon: Bell,
              },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition ${
                  active
                    ? "bg-emerald-500 text-slate-950 shadow-sm"
                    : "bg-slate-900 text-slate-300 ring-1 ring-slate-800 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* TAB 1: TODAY'S MISSION */}
        {activeTab === "today" && (
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 text-xs font-semibold text-emerald-300">
                    Day {dayPlan.day} of {curriculum.meta.totalDays}
                  </span>
                  <span className="rounded-md bg-slate-800 px-2 py-0.5 text-xs text-slate-300">
                    {dayPlan.date}
                  </span>
                  <span className="text-xs text-slate-400">{dayPlan.phase}</span>
                </div>
                <h2 className="mt-1 text-lg font-bold text-white">
                  {dayPlan.title}
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSelectedDay((d) => Math.max(1, d - 1))}
                  disabled={selectedDay <= 1}
                  className="rounded-lg bg-slate-800 p-2 text-slate-200 ring-1 ring-slate-700 hover:bg-slate-700 disabled:opacity-40"
                  aria-label="Previous day"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <select
                  value={selectedDay}
                  onChange={(e) => setSelectedDay(Number(e.target.value))}
                  className="rounded-lg bg-slate-950 px-3 py-2 text-sm text-white ring-1 ring-slate-700"
                >
                  {curriculum.days.map((d) => (
                    <option key={d.day} value={d.day}>
                      Day {d.day} ({d.date})
                    </option>
                  ))}
                </select>
                <button
                  onClick={() =>
                    setSelectedDay((d) =>
                      Math.min(curriculum.meta.totalDays, d + 1)
                    )
                  }
                  disabled={selectedDay >= curriculum.meta.totalDays}
                  className="rounded-lg bg-slate-800 p-2 text-slate-200 ring-1 ring-slate-700 hover:bg-slate-700 disabled:opacity-40"
                  aria-label="Next day"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                {selectedDay !== stats.currentDay && (
                  <button
                    onClick={() => setSelectedDay(stats.currentDay)}
                    className="rounded-lg bg-emerald-500/15 px-3 py-2 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-500/30 hover:bg-emerald-500/25"
                  >
                    Jump to Day {stats.currentDay}
                  </button>
                )}
              </div>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-3 text-xs text-slate-300">
              <strong className="text-emerald-300">How to solve daily:</strong>{" "}
              Click <span className="text-sky-300 font-medium">Solve on LeetCode</span> (255 problems) &rarr; code &amp; pass all tests in{" "}
              <strong className="text-white">Python 3</strong> &rarr; return here and tick the checkbox. For{" "}
              <span className="text-amber-300 font-medium">takeUforward</span> foundational/classic problems (201 problems), solve in Python locally or on TUF, verify with edge cases, then mark done!
            </div>

            <div className="space-y-3">
              {dayProblems.map((p, idx) => {
                const isDone = doneSet.has(p.id);
                const isReview = reviewSet.has(p.id);
                const hintOpen = Boolean(revealedHints[p.key]);
                return (
                  <div
                    key={p.key}
                    className={`rounded-2xl border p-5 transition ${
                      isDone
                        ? "border-emerald-500/40 bg-emerald-950/20"
                        : "border-slate-800 bg-slate-900/70 hover:border-slate-700"
                    }`}
                  >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div className="flex items-start gap-4">
                        <button
                          type="button"
                          onClick={() => toggleProblem(p)}
                          aria-label={`Mark ${p.title} as ${
                            isDone ? "not done" : "done"
                          }`}
                          className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 transition ${
                            isDone
                              ? "border-emerald-400 bg-emerald-500 text-slate-950"
                              : "border-slate-600 bg-slate-950 text-transparent hover:border-emerald-400"
                          }`}
                        >
                          <Check className="h-4 w-4 stroke-[3]" />
                        </button>

                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-xs">
                            <span className="rounded bg-amber-500/15 px-2 py-0.5 font-semibold text-amber-300">
                              Slot #{idx + 1} &middot; A2Z #{p.id}
                            </span>
                            <span className="rounded bg-slate-800 px-2 py-0.5 text-slate-300">
                              Step {p.topicId}: {p.topicName}
                            </span>
                            <span className="rounded bg-slate-800/70 px-2 py-0.5 text-slate-400">
                              {p.subStep}
                            </span>
                            <DifficultyBadge difficulty={p.difficulty} />
                            {p.leetcodeId && (
                              <span className="rounded bg-sky-500/15 px-2 py-0.5 font-medium text-sky-300">
                                LC #{p.leetcodeId}
                              </span>
                            )}
                          </div>

                          <h3
                            className={`mt-2 text-lg font-semibold ${
                              isDone
                                ? "text-emerald-200 line-through decoration-emerald-500/60"
                                : "text-white"
                            }`}
                          >
                            {p.title}
                          </h3>
                          <p className="mt-1 text-sm text-slate-300">
                            {p.whyImportant}
                          </p>
                          <div className="mt-2.5 inline-flex items-start gap-2 rounded-xl border border-sky-500/25 bg-sky-950/30 px-3 py-2 text-xs text-sky-200">
                            <Code2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" />
                            <span>
                              <strong className="text-sky-300">Python Tip:</strong>{" "}
                              {p.pythonTip}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex shrink-0 flex-wrap items-center gap-2 sm:flex-col sm:items-end">
                        <a
                          href={p.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
                        >
                          Solve on {p.platform}
                          <ExternalLink className="h-4 w-4" />
                        </a>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => toggleReview(p)}
                            className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-medium ring-1 transition ${
                              isReview
                                ? "bg-amber-500/20 text-amber-200 ring-amber-500/40"
                                : "bg-slate-800 text-slate-300 ring-slate-700 hover:text-white"
                            }`}
                          >
                            <Bookmark className="h-3.5 w-3.5" />
                            {isReview ? "Bookmarked" : "Revise Later"}
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setRevealedHints((prev) => ({
                                ...prev,
                                [p.key]: !prev[p.key],
                              }))
                            }
                            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-300 ring-1 ring-slate-700 hover:text-white"
                          >
                            <Lightbulb className="h-3.5 w-3.5 text-amber-400" />
                            {hintOpen ? "Hide Hint" : "Pattern Hint"}
                          </button>
                        </div>
                      </div>
                    </div>

                    {hintOpen && (
                      <div className="mt-4 rounded-xl border border-amber-500/30 bg-amber-950/20 px-4 py-3 text-sm text-amber-100">
                        <strong className="text-amber-300">Pattern Cue:</strong>{" "}
                        {p.patternCue}
                      </div>
                    )}

                    <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center">
                      <input
                        type="text"
                        value={progress.notes[String(p.id)] ?? ""}
                        onChange={(e) => updateProblemNote(p.id, e.target.value)}
                        placeholder="Python note (time/space complexity, edge case, trick to remember)..."
                        className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2 text-xs text-slate-200 placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={saveNotesToServer}
                        className="shrink-0 rounded-xl bg-slate-800 px-3 py-2 text-xs font-medium text-slate-200 hover:bg-slate-700"
                      >
                        Save Note
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {dayProblems.every((p) => doneSet.has(p.id)) && (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-4">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-6 w-6 text-emerald-400" />
                  <div>
                    <p className="font-semibold text-emerald-200">
                      Day {selectedDay} Complete! ({stats.uniqueSolved}/
                      {stats.uniqueTotal} total solved)
                    </p>
                    <p className="text-xs text-emerald-300/80">
                      Share your Striver A2Z Python update on LinkedIn or advance
                      to Day {Math.min(curriculum.meta.totalDays, selectedDay + 1)}.
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setActiveTab("linkedin")}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500 px-3.5 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400"
                  >
                    <Linkedin className="h-3.5 w-3.5" />
                    Update LinkedIn Post
                  </button>
                  {selectedDay < curriculum.meta.totalDays && (
                    <button
                      onClick={() => setSelectedDay(selectedDay + 1)}
                      className="rounded-xl bg-emerald-500 px-3.5 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400"
                    >
                      Go to Day {selectedDay + 1} &rarr;
                    </button>
                  )}
                </div>
              </div>
            )}
          </section>
        )}

        {/* TAB 2: BEGINNER DSA GUIDE (FOR TODAY'S ORIENTATION) */}
        {activeTab === "guide" && (
          <section className="space-y-4">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="rounded-md bg-sky-500/15 px-2.5 py-0.5 text-xs font-semibold text-sky-300">
                    Start Here Today &middot; Beginner Orientation
                  </span>
                  <h2 className="mt-2 text-lg font-bold text-white">
                    What is What in DSA? (All 18 Striver Steps Explained for Python)
                  </h2>
                  <p className="mt-1 max-w-3xl text-sm text-slate-300">
                    Read through these 18 steps today so every topic feels familiar
                    before you start solving Day 1 tomorrow morning (
                    {curriculum.meta.startDate}). Each step shows what it is, a
                    real-world analogy, and the exact Python tools you will use.
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {PHASES.map((ph) => (
                    <button
                      key={ph}
                      onClick={() => setGuidePhase(ph)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                        guidePhase === ph
                          ? "bg-sky-500 text-slate-950"
                          : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                      }`}
                    >
                      {ph === "all" ? "All 18 Steps" : ph.split(":")[0]}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-3 text-xs text-slate-300">
              <strong className="text-emerald-300">How to solve daily:</strong>{" "}
              Click <span className="text-sky-300 font-medium">Solve on LeetCode</span> (255 problems) &rarr; code &amp; pass all tests in{" "}
              <strong className="text-white">Python 3</strong> &rarr; return here and tick the checkbox. For{" "}
              <span className="text-amber-300 font-medium">takeUforward</span> foundational/classic problems (201 problems), solve in Python locally or on TUF, verify with edge cases, then mark done!
            </div>

            <div className="space-y-3">
              {filteredGuideSteps.map((step) => {
                const isOpen = Boolean(expandedStepIds[step.id]);
                const solvedInStep = step.problemIds.filter((id) =>
                  doneSet.has(id)
                ).length;
                return (
                  <div
                    key={step.id}
                    className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedStepIds((prev) => ({
                            ...prev,
                            [step.id]: !prev[step.id],
                          }))
                        }
                        className="flex items-center gap-3 text-left"
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-sm font-bold text-emerald-300 ring-1 ring-emerald-500/30">
                          {step.id}
                        </span>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-base font-bold text-white">
                              Step {step.id}: {step.name}
                            </h3>
                            <span className="rounded bg-slate-800 px-2 py-0.5 text-[11px] text-slate-300">
                              {step.problemIds.length} problems
                            </span>
                            <span className="rounded bg-sky-500/10 px-2 py-0.5 text-[11px] text-sky-300">
                              {step.phase}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-slate-400">
                            {step.description}
                          </p>
                        </div>
                      </button>

                      <div className="flex items-center gap-2">
                        <span className="rounded-full bg-slate-800 px-2.5 py-1 text-xs font-medium text-emerald-300">
                          {solvedInStep}/{step.problemIds.length}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setTopicFilter(step.id);
                            setActiveTab("topics");
                          }}
                          className="rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-200 ring-1 ring-slate-700 hover:bg-slate-700"
                        >
                          Open Problems
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedStepIds((prev) => ({
                              ...prev,
                              [step.id]: !prev[step.id],
                            }))
                          }
                          aria-label={`Toggle Step ${step.id} details`}
                          className="rounded-lg bg-slate-800 p-1.5 text-slate-300 hover:text-white"
                        >
                          {isOpen ? (
                            <ChevronUp className="h-4 w-4" />
                          ) : (
                            <ChevronDown className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    {isOpen && (
                      <div className="mt-4 grid grid-cols-1 gap-4 border-t border-slate-800 pt-4 lg:grid-cols-2">
                        <div className="space-y-3">
                          <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5">
                            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                              What is it?
                            </p>
                            <p className="mt-1 text-sm leading-relaxed text-slate-200">
                              {step.beginnerSummary}
                            </p>
                          </div>

                          <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5">
                            <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                              Real-World Analogy
                            </p>
                            <p className="mt-1 text-sm text-slate-300">
                              {step.realWorldAnalogy}
                            </p>
                          </div>

                          <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-sky-400">
                              Python Tools You&apos;ll Use
                            </p>
                            <div className="mt-2 flex flex-wrap gap-1.5">
                              {step.pythonToolkit.map((tool) => (
                                <span
                                  key={tool}
                                  className="rounded-lg bg-sky-500/10 px-2.5 py-1 font-mono text-xs text-sky-200 ring-1 ring-sky-500/20"
                                >
                                  {tool}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-950 p-3.5">
                          <div>
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-semibold text-slate-300">
                                Python Pattern Starter
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  handleCopyStarterCode(
                                    step.id,
                                    step.pythonStarterCode
                                  )
                                }
                                className="inline-flex items-center gap-1 rounded-md bg-slate-800 px-2 py-1 text-[11px] text-slate-200 hover:bg-slate-700"
                              >
                                <Copy className="h-3 w-3" />
                                {copiedCodeStep === step.id
                                  ? "Copied!"
                                  : "Copy"}
                              </button>
                            </div>
                            <pre className="mt-2 overflow-x-auto rounded-lg bg-slate-900/90 p-3 font-mono text-xs leading-relaxed text-emerald-200">
                              {step.pythonStarterCode}
                            </pre>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* TAB 3: FULL STRIVER A2Z SHEET (456 PROBLEMS) */}
        {activeTab === "topics" && (
          <section className="space-y-4">
            <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
              <div className="relative min-w-[200px] flex-1">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search problem title, LeetCode #, Step, or Python tip..."
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 py-2 pl-9 pr-3 text-sm text-white placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none"
                />
              </div>
              <select
                value={topicFilter}
                onChange={(e) =>
                  setTopicFilter(
                    e.target.value === "all" ? "all" : Number(e.target.value)
                  )
                }
                className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-200"
              >
                <option value="all">All 18 Steps</option>
                {curriculum.topics.map((t) => (
                  <option key={t.id} value={t.id}>
                    Step {t.id}: {t.name}
                  </option>
                ))}
              </select>
              <select
                value={diffFilter}
                onChange={(e) => setDiffFilter(e.target.value)}
                className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-200"
              >
                <option value="all">All Difficulties</option>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
              <select
                value={statusFilter}
                onChange={(e) =>
                  setStatusFilter(
                    e.target.value as "all" | "todo" | "done" | "review"
                  )
                }
                className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-200"
              >
                <option value="all">All Status</option>
                <option value="todo">Unsolved</option>
                <option value="done">Completed</option>
                <option value="review">Bookmarked for Revision</option>
              </select>
            </div>

            <div className="space-y-4">
              {filteredTopics.map(({ topic, problems }) => {
                const topicDone = topic.problemIds.filter((id) =>
                  doneSet.has(id)
                ).length;
                const pct = Math.round(
                  (topicDone / topic.problemIds.length) * 100
                );
                return (
                  <div
                    key={topic.id}
                    className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-base font-bold text-white">
                            Step {topic.id}: {topic.name}
                          </h3>
                          <span className="rounded bg-slate-800 px-2 py-0.5 text-[11px] text-slate-300">
                            {topic.phase}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400">
                          {topic.description}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="hidden h-2 w-24 overflow-hidden rounded-full bg-slate-800 sm:block">
                          <div
                            className="h-full rounded-full bg-emerald-500"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="rounded-full bg-slate-800 px-3 py-1 text-xs font-semibold text-emerald-300">
                          {topicDone} / {topic.problemIds.length} solved
                        </span>
                      </div>
                    </div>

                    <div className="mt-3 divide-y divide-slate-800/70">
                      {problems.map((p) => {
                        const checked = doneSet.has(p.id);
                        const isRev = reviewSet.has(p.id);
                        return (
                          <div
                            key={p.key}
                            className="flex flex-wrap items-center justify-between gap-3 py-2.5"
                          >
                            <div className="flex min-w-0 flex-1 items-center gap-3">
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleProblem(p)}
                                className="h-4 w-4 shrink-0 cursor-pointer accent-emerald-500"
                              />
                              <span className="w-12 shrink-0 text-xs font-semibold text-amber-300">
                                #{p.id}
                              </span>
                              <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-2">
                                  <a
                                    href={p.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className={`text-sm font-medium hover:text-sky-300 ${
                                      checked
                                        ? "text-slate-500 line-through"
                                        : "text-slate-100"
                                    }`}
                                  >
                                    {p.title}
                                  </a>
                                  {p.leetcodeId && (
                                    <span className="rounded bg-sky-500/15 px-1.5 py-0.5 text-[11px] text-sky-300">
                                      LC #{p.leetcodeId}
                                    </span>
                                  )}
                                  <span className="rounded bg-slate-800/80 px-1.5 py-0.5 text-[11px] text-slate-400">
                                    {p.subStep}
                                  </span>
                                </div>
                                <p className="mt-0.5 truncate text-xs text-slate-400">
                                  <span className="text-sky-400">Python:</span>{" "}
                                  {p.pythonTip}
                                </p>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 text-xs">
                              <button
                                onClick={() => toggleReview(p)}
                                title="Bookmark for revision"
                                className={`rounded p-1.5 transition ${
                                  isRev
                                    ? "bg-amber-500/20 text-amber-300"
                                    : "bg-slate-800 text-slate-400 hover:text-white"
                                }`}
                              >
                                <Bookmark className="h-3.5 w-3.5" />
                              </button>
                              <button
                                onClick={() => {
                                  setSelectedDay(p.day);
                                  setActiveTab("today");
                                }}
                                className="rounded bg-slate-800 px-2 py-1 text-slate-300 hover:bg-slate-700"
                              >
                                Day {p.day}
                              </button>
                              <DifficultyBadge difficulty={p.difficulty} />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* TAB 4: 90-DAY (3-MONTH) ROADMAP */}
        {activeTab === "schedule" && (
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
              <div>
                <h2 className="text-base font-bold text-white">
                  {curriculum.meta.totalDays}-Day (3-Month) Striver A2Z Python Roadmap
                </h2>
                <p className="text-xs text-slate-400">
                  5 problems/day (Days 1–84) and 6/day (Days 85–90) from{" "}
                  {curriculum.meta.startDate} to{" "}
                  {curriculum.meta.endDate ?? "2027-03-07"} across 4 progressive
                  phases.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {PHASES.map((ph) => (
                  <button
                    key={ph}
                    onClick={() => setSchedulePhase(ph)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                      schedulePhase === ph
                        ? "bg-emerald-500 text-slate-950"
                        : "bg-slate-800 text-slate-300"
                    }`}
                  >
                    {ph === "all"
                      ? `All ${curriculum.meta.totalDays} Days`
                      : ph.split(":")[0]}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
              {curriculum.days
                .filter(
                  (d) => schedulePhase === "all" || d.phase === schedulePhase
                )
                .map((d) => {
                  const probs = getDayProblems(d.day);
                  const doneCount = probs.filter((p) =>
                    doneSet.has(p.id)
                  ).length;
                  const allDone = doneCount === probs.length;
                  return (
                    <div
                      key={d.day}
                      className={`rounded-2xl border p-4 transition ${
                        allDone
                          ? "border-emerald-500/40 bg-emerald-950/15"
                          : "border-slate-800 bg-slate-900/60"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <button
                          onClick={() => {
                            setSelectedDay(d.day);
                            setActiveTab("today");
                          }}
                          className="text-left"
                        >
                          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                            Day {d.day} &middot; {d.date}
                          </span>
                          <h3 className="text-sm font-bold text-white hover:underline">
                            {d.title}
                          </h3>
                        </button>
                        <span
                          className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                            allDone
                              ? "bg-emerald-500/20 text-emerald-300"
                              : "bg-slate-800 text-slate-300"
                          }`}
                        >
                          {doneCount}/{probs.length}
                        </span>
                      </div>

                      <div className="mt-3 space-y-2">
                        {probs.map((p) => {
                          const checked = doneSet.has(p.id);
                          return (
                            <div
                              key={p.key}
                              className="flex items-center justify-between gap-2 rounded-lg bg-slate-950/70 px-2.5 py-2 text-xs"
                            >
                              <div className="flex min-w-0 items-center gap-2">
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() => toggleProblem(p)}
                                  className="h-4 w-4 cursor-pointer accent-emerald-500"
                                />
                                <a
                                  href={p.url}
                                  target="_blank"
                                  rel="noreferrer"
                                  className={`truncate hover:text-sky-300 ${
                                    checked
                                      ? "text-slate-500 line-through"
                                      : "text-slate-200"
                                  }`}
                                >
                                  {p.title}
                                </a>
                              </div>
                              <DifficultyBadge difficulty={p.difficulty} />
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
            </div>
          </section>
        )}

        {/* TAB 5: LINKEDIN TRACKER */}
        {activeTab === "linkedin" && (
          <section className="grid grid-cols-1 gap-5 lg:grid-cols-5">
            <div className="space-y-4 lg:col-span-3">
              <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="text-base font-bold text-white">
                      LinkedIn Striver A2Z (Python) Post Composer
                    </h2>
                    <p className="text-xs text-slate-400">
                      Auto-tracks your solved count ({stats.uniqueSolved}/
                      {stats.uniqueTotal}) and syncs to LINKEDIN_POST.md on GitHub.
                    </p>
                  </div>
                  <div className="flex gap-1.5">
                    {(["daily", "milestone", "weekly"] as const).map((s) => (
                      <button
                        key={s}
                        onClick={() => setLinkedinStyle(s)}
                        className={`rounded-lg px-2.5 py-1 text-xs font-medium capitalize ${
                          linkedinStyle === s
                            ? "bg-sky-500 text-slate-950"
                            : "bg-slate-800 text-slate-300"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <textarea
                  rows={14}
                  value={customLinkedinDraft}
                  onChange={(e) => setCustomLinkedinDraft(e.target.value)}
                  className="mt-4 w-full rounded-xl border border-slate-700 bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-100 focus:border-sky-500 focus:outline-none"
                />

                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    onClick={handleCopyLinkedIn}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-slate-800 px-4 py-2 text-xs font-semibold text-white ring-1 ring-slate-700 hover:bg-slate-700"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    {copiedLinkedin ? "Copied!" : "Copy Post"}
                  </button>
                  <a
                    href={linkedinShareUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400"
                  >
                    <Linkedin className="h-3.5 w-3.5" />
                    Open &amp; Post on LinkedIn
                    <ExternalLink className="h-3 w-3" />
                  </a>
                  <button
                    onClick={logLinkedInPost}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500/20 px-4 py-2 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-500/30 hover:bg-emerald-500/30"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    Mark Posted &amp; Save to GitHub
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-2">
              <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
                <h3 className="text-sm font-bold text-white">
                  LinkedIn Accountability Log
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  Total posts logged: {progress.linkedinPosts.length} &middot;
                  Current count: {stats.uniqueSolved} solved
                </p>
                <div className="mt-4 space-y-2.5">
                  {progress.linkedinPosts.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-slate-700 p-4 text-xs text-slate-400">
                      No LinkedIn updates logged yet. Start Day 1 tomorrow, tick
                      off your daily Python problems, and log your first update here!
                    </div>
                  ) : (
                    progress.linkedinPosts
                      .slice()
                      .reverse()
                      .map((entry, idx) => (
                        <div
                          key={`${entry.date}-${idx}`}
                          className="rounded-xl border border-slate-800 bg-slate-950/70 p-3 text-xs"
                        >
                          <div className="flex items-center justify-between font-semibold text-sky-300">
                            <span>
                              {entry.date} &middot; Day {entry.day}
                            </span>
                            <span>
                              {entry.solvedCount}/{stats.uniqueTotal} solved
                            </span>
                          </div>
                          <p className="mt-1 line-clamp-2 text-slate-400">
                            {entry.snippet}
                          </p>
                        </div>
                      ))
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* TAB 6: REMINDERS, NOTIFICATIONS & ANTI-SPAM EMAIL HUB */}
        {activeTab === "automation" && (
          <section className="grid grid-cols-1 gap-5 lg:grid-cols-5">
            <div className="space-y-4 lg:col-span-3">
              {/* Browser Desktop Notification Card */}
              <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <Bell className="h-5 w-5 text-sky-400" />
                    <div>
                      <h2 className="text-base font-bold text-white">
                        Browser Desktop Notifications
                      </h2>
                      <p className="text-xs text-slate-400">
                        Permission:{" "}
                        <span className="font-semibold text-slate-200">
                          {notifPermission}
                        </span>{" "}
                        &middot; Fires daily at your chosen time while open
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      type="time"
                      value={progress.reminderTime || "07:00"}
                      onChange={(e) =>
                        persistProgress(
                          { ...progress, reminderTime: e.target.value },
                          `chore(reminder): update reminder time to ${e.target.value}`
                        )
                      }
                      className="rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1.5 text-xs text-white"
                    />
                    <button
                      onClick={handleEnableNotifications}
                      className="rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-slate-950 hover:bg-emerald-400"
                    >
                      {notifPermission === "granted"
                        ? "Notifications Active"
                        : "Enable Notifications"}
                    </button>
                    <button
                      onClick={handleTestNotification}
                      className="rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-200 ring-1 ring-slate-700 hover:bg-slate-700"
                    >
                      Test Popup
                    </button>
                  </div>
                </div>
                {notifFeedback && (
                  <p className="mt-3 rounded-xl border border-sky-500/30 bg-sky-500/10 px-3 py-2 text-xs text-sky-200">
                    {notifFeedback}
                  </p>
                )}
              </div>

              {/* Daily Email Preview */}
              <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="flex items-center gap-2 text-base font-bold text-white">
                      <Mail className="h-4 w-4 text-emerald-400" />
                      Daily Gmail Reminder Preview (Day {selectedDay})
                    </h2>
                    <p className="text-xs text-slate-400">
                      To: {emailPreview.to} &middot; Subject:{" "}
                      <span className="text-slate-200">
                        {emailPreview.subject}
                      </span>
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setEmailPreviewMode("html")}
                      className={`rounded-lg px-2.5 py-1 text-xs font-medium ${
                        emailPreviewMode === "html"
                          ? "bg-emerald-500 text-slate-950"
                          : "bg-slate-800 text-slate-300"
                      }`}
                    >
                      HTML
                    </button>
                    <button
                      onClick={() => setEmailPreviewMode("text")}
                      className={`rounded-lg px-2.5 py-1 text-xs font-medium ${
                        emailPreviewMode === "text"
                          ? "bg-emerald-500 text-slate-950"
                          : "bg-slate-800 text-slate-300"
                      }`}
                    >
                      Plain Text
                    </button>
                    <button
                      onClick={handleSendTestEmail}
                      disabled={sendingEmail}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500 px-3 py-1.5 text-xs font-semibold text-slate-950 hover:bg-sky-400 disabled:opacity-50"
                    >
                      <Send className="h-3.5 w-3.5" />
                      {sendingEmail ? "Sending..." : "Send Test Email"}
                    </button>
                  </div>
                </div>

                {emailFeedback && (
                  <div
                    className={`mt-3 rounded-xl border px-3.5 py-2.5 text-xs ${
                      emailFeedback.ok
                        ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-200"
                        : "border-amber-500/40 bg-amber-500/10 text-amber-200"
                    }`}
                  >
                    {emailFeedback.message}
                  </div>
                )}

                <div className="mt-4 overflow-hidden rounded-xl border border-slate-700 bg-white">
                  {emailPreviewMode === "html" ? (
                    <iframe
                      title="Email HTML preview"
                      srcDoc={emailPreview.html}
                      className="h-[460px] w-full bg-slate-50"
                    />
                  ) : (
                    <pre className="h-[460px] overflow-auto whitespace-pre-wrap bg-slate-950 p-4 font-mono text-xs text-slate-200">
                      {emailPreview.text}
                    </pre>
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-2">
              <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
                <div className="flex items-center gap-2 text-emerald-400">
                  <ShieldCheck className="h-5 w-5" />
                  <h3 className="text-sm font-bold text-white">
                    Anti-Spam Gmail Deliverability
                  </h3>
                </div>
                <div className="mt-3 space-y-3">
                  {ANTI_SPAM_PRACTICES.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-xl border border-slate-800 bg-slate-950/70 p-3"
                    >
                      <p className="text-xs font-semibold text-emerald-300">
                        {item.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-400">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 text-xs">
                <div className="flex items-center gap-2 text-sky-400">
                  <Clock className="h-4 w-4" />
                  <h3 className="text-sm font-bold text-white">
                    Automated Daily Cron Status
                  </h3>
                </div>
                <ul className="mt-3 space-y-2 text-slate-300">
                  <li>
                    &bull; <strong>GitHub Action:</strong>{" "}
                    <code>.github/workflows/daily-dsa-reminder.yml</code> runs
                    daily at <strong>07:00 AM IST</strong> (01:30 UTC) to
                    commit logs &amp; send Gmail reminder.
                  </li>
                  <li>
                    &bull; <strong>Vercel Cron:</strong>{" "}
                    <code>vercel.json</code> calls{" "}
                    <code>/api/cron/daily</code> at 07:00 AM IST.
                  </li>
                  <li>
                    &bull; <strong>Mailer Env:</strong>{" "}
                    {mailerConfigured ? (
                      <span className="text-emerald-400">Configured</span>
                    ) : (
                      <span className="text-amber-300">
                        Add <code>GMAIL_APP_PASSWORD</code> in GitHub Secrets &amp;
                        Vercel Env
                      </span>
                    )}
                  </li>
                  <li>
                    &bull; <strong>Live Checkbox Sync:</strong>{" "}
                    {githubConfigured ? (
                      <span className="text-emerald-400">Configured</span>
                    ) : (
                      <span className="text-amber-300">
                        Add <code>GITHUB_TOKEN</code> in Vercel Env for
                        cross-device GitHub sync
                      </span>
                    )}
                  </li>
                </ul>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

function DifficultyBadge({ difficulty }: { difficulty: string }) {
  const styles =
    difficulty === "Easy"
      ? "bg-emerald-500/15 text-emerald-300"
      : difficulty === "Medium"
      ? "bg-amber-500/15 text-amber-300"
      : "bg-rose-500/15 text-rose-300";
  return (
    <span className={`rounded px-2 py-0.5 text-xs font-semibold ${styles}`}>
      {difficulty}
    </span>
  );
}
