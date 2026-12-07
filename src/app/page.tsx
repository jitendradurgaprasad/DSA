import { Suspense } from "react";
import DsaDashboard from "@/components/DsaDashboard";
import { isGitHubSyncConfigured, readProgress } from "@/lib/githubSync";
import { isMailerConfigured } from "@/lib/mailer";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { progress } = await readProgress();
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://dsa-daily-mastery.vercel.app";

  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-slate-950 text-sm text-slate-400">
          Loading Striver A2Z DSA (Python) Tracker...
        </div>
      }
    >
      <DsaDashboard
        initialProgress={progress}
        initialGitHubConfigured={isGitHubSyncConfigured()}
        initialMailerConfigured={isMailerConfigured()}
        initialSiteUrl={siteUrl}
      />
    </Suspense>
  );
}
