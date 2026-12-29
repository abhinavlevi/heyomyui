import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

export interface GitHubContributor {
  login: string;
  avatarUrl: string;
  profileUrl: string;
  contributions: number;
}

export type GitHubCommunityData =
  | {
      status: 'unconfigured';
    }
  | {
      status: 'error';
      repoUrl: string;
      fullName: string;
      reason: 'rate_limited' | 'not_found' | 'network_error';
    }
  | {
      status: 'ready';
      repoUrl: string;
      fullName: string;
      stars: number;
      forks: number;
      contributors: GitHubContributor[];
      totalContributors: number;
    };

function parseGitHubRepoSlug(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  // Matches owner/repo directly
  if (/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(trimmed)) {
    return trimmed.replace(/\.git$/, '');
  }

  // Matches https://github.com/owner/repo(.git) or git@github.com:owner/repo(.git)
  const match = trimmed.match(/github\.com[:/]([A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+?)(?:\.git)?\/?$/);
  return match?.[1] ?? null;
}

export function resolveGitHubRepoSlug(): string | null {
  const fromEnv = process.env.GITHUB_REPOSITORY ?? process.env.NEXT_PUBLIC_GITHUB_REPOSITORY;
  if (fromEnv) {
    const parsed = parseGitHubRepoSlug(fromEnv);
    if (parsed) return parsed;
  }

  try {
    const remoteUrl = execFileSync('git', ['remote', 'get-url', 'origin'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    });
    const parsed = parseGitHubRepoSlug(remoteUrl);
    if (parsed) return parsed;
  } catch {
    // No git remote configured.
  }

  try {
    const rootPkgPath = resolve(process.cwd(), '../../package.json');
    const pkg = JSON.parse(readFileSync(rootPkgPath, 'utf8')) as {
      repository?: string | { url?: string };
    };
    const rawRepo = typeof pkg.repository === 'string' ? pkg.repository : pkg.repository?.url;
    if (rawRepo) {
      const parsed = parseGitHubRepoSlug(rawRepo);
      if (parsed) return parsed;
    }
  } catch {
    // No repository field in root package.json.
  }

  return null;
}

export async function getGitHubCommunityData(): Promise<GitHubCommunityData> {
  const slug = resolveGitHubRepoSlug();
  if (!slug) {
    return { status: 'unconfigured' };
  }

  const repoUrl = `https://github.com/${slug}`;
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'heyomyui-docs',
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const [repoRes, contributorsRes] = await Promise.all([
      fetch(`https://api.github.com/repos/${slug}`, {
        headers,
        next: { revalidate: 3600 },
      }),
      fetch(`https://api.github.com/repos/${slug}/contributors?per_page=12`, {
        headers,
        next: { revalidate: 3600 },
      }),
    ]);

    if (repoRes.status === 403 || repoRes.status === 429) {
      return { status: 'error', repoUrl, fullName: slug, reason: 'rate_limited' };
    }
    if (repoRes.status === 404) {
      return { status: 'error', repoUrl, fullName: slug, reason: 'not_found' };
    }
    if (!repoRes.ok) {
      return { status: 'error', repoUrl, fullName: slug, reason: 'network_error' };
    }

    const repoJson = (await repoRes.json()) as {
      stargazers_count?: number;
      forks_count?: number;
      html_url?: string;
    };

    let contributors: GitHubContributor[] = [];
    if (contributorsRes.ok) {
      const list = (await contributorsRes.json()) as Array<{
        login?: string;
        avatar_url?: string;
        html_url?: string;
        contributions?: number;
        type?: string;
      }>;
      if (Array.isArray(list)) {
        contributors = list
          .filter((c) => c.login && c.avatar_url && c.html_url && c.type !== 'Bot')
          .map((c) => ({
            login: c.login!,
            avatarUrl: c.avatar_url!,
            profileUrl: c.html_url!,
            contributions: c.contributions ?? 0,
          }));
      }
    }

    return {
      status: 'ready',
      repoUrl: repoJson.html_url ?? repoUrl,
      fullName: slug,
      stars: repoJson.stargazers_count ?? 0,
      forks: repoJson.forks_count ?? 0,
      contributors,
      totalContributors: contributors.length,
    };
  } catch {
    return { status: 'error', repoUrl, fullName: slug, reason: 'network_error' };
  }
}
