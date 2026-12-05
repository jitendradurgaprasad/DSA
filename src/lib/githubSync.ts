import fs from "node:fs/promises";
import path from "node:path";
import { DEFAULT_PROGRESS } from "./curriculum";
import { buildLinkedInMarkdown, buildProgressMarkdown } from "./linkedin";
import type { ProgressState } from "./types";

const LOCAL_PROGRESS_PATH = path.join(process.cwd(), "data", "progress.json");

function getGitHubConfig() {
  const token = process.env.GITHUB_TOKEN?.trim() || "";
  const owner = process.env.GITHUB_OWNER?.trim() || "jitendradurgaprasad";
  const repo = process.env.GITHUB_REPO?.trim() || "DSA";
  const branch = process.env.GITHUB_BRANCH?.trim() || "main";
  return { token, owner, repo, branch, configured: Boolean(token) };
}

export function isGitHubSyncConfigured(): boolean {
  return Boolean(process.env.GITHUB_TOKEN?.trim());
}

export async function readProgress(): Promise<{
  progress: ProgressState;
  source: "github" | "local";
}> {
  const gh = getGitHubConfig();
  if (gh.configured) {
    try {
      const res = await fetch(
        `https://api.github.com/repos/${gh.owner}/${gh.repo}/contents/data/progress.json?ref=${gh.branch}`,
        {
          headers: {
            Authorization: `Bearer ${gh.token}`,
            Accept: "application/vnd.github+json",
          },
          cache: "no-store",
        }
      );
      if (res.ok) {
        const json = (await res.json()) as { content: string };
        const decoded = Buffer.from(json.content, "base64").toString("utf-8");
        return {
          progress: { ...DEFAULT_PROGRESS, ...JSON.parse(decoded) },
          source: "github",
        };
      }
    } catch {
      // Fallback to local file below
    }
  }

  try {
    const raw = await fs.readFile(LOCAL_PROGRESS_PATH, "utf-8");
    return {
      progress: { ...DEFAULT_PROGRESS, ...JSON.parse(raw) },
      source: "local",
    };
  } catch {
    return { progress: DEFAULT_PROGRESS, source: "local" };
  }
}

async function upsertGitHubFile(
  filePath: string,
  content: string,
  message: string
): Promise<boolean> {
  const gh = getGitHubConfig();
  if (!gh.configured) return false;

  const url = `https://api.github.com/repos/${gh.owner}/${gh.repo}/contents/${filePath}`;
  let sha: string | undefined;

  const existing = await fetch(`${url}?ref=${gh.branch}`, {
    headers: {
      Authorization: `Bearer ${gh.token}`,
      Accept: "application/vnd.github+json",
    },
    cache: "no-store",
  });
  if (existing.ok) {
    const data = (await existing.json()) as { sha?: string };
    sha = data.sha;
  }

  const putRes = await fetch(url, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${gh.token}`,
      Accept: "application/vnd.github+json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      message,
      content: Buffer.from(content, "utf-8").toString("base64"),
      branch: gh.branch,
      ...(sha ? { sha } : {}),
    }),
  });

  return putRes.ok;
}

export async function writeProgress(
  next: ProgressState,
  commitMessage?: string,
  siteUrl?: string
): Promise<{ syncedToGitHub: boolean; savedLocally: boolean }> {
  let savedLocally = false;
  try {
    await fs.writeFile(
      LOCAL_PROGRESS_PATH,
      JSON.stringify(next, null, 2),
      "utf-8"
    );
    savedLocally = true;
  } catch {
    // Vercel serverless filesystem is read-only outside /tmp; GitHub API handles persistence
  }

  const gh = getGitHubConfig();
  if (!gh.configured) {
    return { syncedToGitHub: false, savedLocally };
  }

  const msg =
    commitMessage ||
    `chore(progress): ${next.completedIds.length} DSA problems solved`;

  const okProgress = await upsertGitHubFile(
    "data/progress.json",
    JSON.stringify(next, null, 2) + "\n",
    msg
  );
  if (okProgress) {
    await Promise.allSettled([
      upsertGitHubFile(
        "PROGRESS.md",
        buildProgressMarkdown(next),
        `docs(progress): update PROGRESS.md (${next.completedIds.length} solved)`
      ),
      upsertGitHubFile(
        "LINKEDIN_POST.md",
        buildLinkedInMarkdown(next, siteUrl),
        `docs(linkedin): update solved counter (${next.completedIds.length} solved)`
      ),
    ]);
  }

  return { syncedToGitHub: okProgress, savedLocally };
}
