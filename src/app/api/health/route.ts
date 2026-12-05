import { NextRequest, NextResponse } from "next/server";
import { isGitHubSyncConfigured } from "@/lib/githubSync";
import { isMailerConfigured } from "@/lib/mailer";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  return NextResponse.json({
    ok: true,
    githubSyncConfigured: isGitHubSyncConfigured(),
    mailerConfigured: isMailerConfigured(),
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || req.nextUrl.origin,
  });
}
