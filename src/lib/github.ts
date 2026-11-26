import {
  githubFallbackSnapshot,
  type GitHubProfileSnapshot,
  type GitHubRepoSummary,
} from '@/data/github-fallback';
import { publishedProjects } from '@/data/projects';

const CACHE_TTL_MS = 10 * 60 * 1000;
let cached: { expiresAt: number; data: GitHubProfileSnapshot } | null = null;

const repoSlugMap = new Map(
  publishedProjects
    .filter(p => p.repoName)
    .map(p => [p.repoName!, p.slug]),
);

export async function getGitHubSnapshot(): Promise<GitHubProfileSnapshot> {
  if (cached && Date.now() < cached.expiresAt) {
    return cached.data;
  }

  try {
    const headers: HeadersInit = {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'monish-portfolio-backend',
    };
    const [userRes, reposRes] = await Promise.all([
      fetch('https://api.github.com/users/monish0705', {
        headers,
        signal: AbortSignal.timeout(4500),
        next: { revalidate: 600 },
      }),
      fetch('https://api.github.com/users/monish0705/repos?per_page=100&sort=updated', {
        headers,
        signal: AbortSignal.timeout(4500),
        next: { revalidate: 600 },
      }),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      return githubFallbackSnapshot;
    }

    const user = (await userRes.json()) as {
      login?: string;
      name?: string;
      bio?: string;
      public_repos?: number;
      followers?: number;
      following?: number;
      html_url?: string;
    };

    const rawRepos = (await reposRes.json()) as Array<{
      name: string;
      html_url: string;
      description: string | null;
      language: string | null;
      stargazers_count: number;
      homepage: string | null;
      updated_at: string;
      fork: boolean;
    }>;

    const repos: GitHubRepoSummary[] = rawRepos
      .filter(repo => !repo.fork)
      .map(repo => ({
        name: repo.name,
        url: repo.html_url,
        description: repo.description,
        language: repo.language,
        stars: repo.stargazers_count,
        homepage:
          repo.homepage && repo.homepage.startsWith('http')
            ? repo.homepage
            : repo.homepage
              ? `https://${repo.homepage}`
              : null,
        updatedAt: repo.updated_at,
        featuredCaseStudySlug: repoSlugMap.get(repo.name),
      }));

    const snapshot: GitHubProfileSnapshot = {
      login: user.login ?? githubFallbackSnapshot.login,
      name: user.name ?? githubFallbackSnapshot.name,
      bio: user.bio ?? githubFallbackSnapshot.bio,
      publicRepos: user.public_repos ?? repos.length,
      followers: user.followers ?? githubFallbackSnapshot.followers,
      following: user.following ?? githubFallbackSnapshot.following,
      profileUrl: user.html_url ?? githubFallbackSnapshot.profileUrl,
      source: 'live-github-api',
      fetchedAt: new Date().toISOString(),
      repos,
    };

    cached = { expiresAt: Date.now() + CACHE_TTL_MS, data: snapshot };
    return snapshot;
  } catch {
    return githubFallbackSnapshot;
  }
}
