import { NextRequest, NextResponse } from "next/server";
import { computeStats } from "@/lib/curriculum";
import {
  isGitHubSyncConfigured,
  readProgress,
  writeProgress,
} from "@/lib/githubSync";
import type { ProgressState } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function GET() {
  const { progress, source } = await readProgress();
  return NextResponse.json({
    progress,
    stats: computeStats(progress),
    source,
    githubSyncConfigured: isGitHubSyncConfigured(),
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      progress?: ProgressState;
      commitMessage?: string;
    };
    if (!body?.progress || !Array.isArray(body.progress.completedIds)) {
      return NextResponse.json(
        { error: "Invalid progress payload" },
        { status: 400 }
      );
    }

    const origin =
      process.env.NEXT_PUBLIC_SITE_URL || req.nextUrl.origin || undefined;

    const result = await writeProgress(
      body.progress,
      body.commitMessage,
      origin
    );

    return NextResponse.json({
      ok: true,
      ...result,
      githubSyncConfigured: isGitHubSyncConfigured(),
      stats: computeStats(body.progress),
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to save progress" },
      { status: 500 }
    );
  }
}
