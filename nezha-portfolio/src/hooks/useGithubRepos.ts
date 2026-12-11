import { useEffect, useState } from 'react';
import type { GithubRepoStats } from '@/types';

const CACHE_KEY = 'ctkqiang-nezhacyber-repos-v3';
const CACHE_TTL = 1000 * 60 * 30;

interface RawRepo {
  full_name: string;
  name: string;
  owner?: { login?: string };
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  html_url: string;
  description: string | null;
  pushed_at: string;
  fork?: boolean;
  archived?: boolean;
}

export function useGithubRepos() {
  const [repoMap, setRepoMap] = useState<Record<string, GithubRepoStats>>({});
  const [orgRepoCount, setOrgRepoCount] = useState<number>(15);
  const [totalStars, setTotalStars] = useState<number | null>(null);
  const [repoCount, setRepoCount] = useState<number | null>(null);

  useEffect(() => {
    let active = true;

    const hydrate = (repos: GithubRepoStats[], orgCount: number) => {
      if (!active) return;
      const map: Record<string, GithubRepoStats> = {};
      let stars = 0;
      const seen = new Set<string>();
      for (const r of repos) {
        const keyFull = `${r.owner.toLowerCase()}/${r.name.toLowerCase()}`;
        const keyShort = r.name.toLowerCase();
        map[keyFull] = r;
        if (!map[keyShort] || r.stargazers_count > map[keyShort].stargazers_count) {
          map[keyShort] = r;
        }
        if (!seen.has(keyFull)) {
          seen.add(keyFull);
          stars += r.stargazers_count || 0;
        }
      }
      setRepoMap(map);
      setOrgRepoCount(orgCount);
      setTotalStars(stars);
      setRepoCount(repos.length);
    };

    try {
      const cached = window.sessionStorage.getItem(CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached) as {
          ts: number;
          data: GithubRepoStats[];
          orgCount: number;
        };
        if (Date.now() - parsed.ts < CACHE_TTL && Array.isArray(parsed.data)) {
          hydrate(parsed.data, parsed.orgCount || 15);
          return;
        }
      }
    } catch {
      // ignore storage errors
    }

    Promise.all([
      fetch('https://api.github.com/orgs/NezhaCyber/repos?per_page=100&sort=updated').then((r) =>
        r.ok ? (r.json() as Promise<RawRepo[]>) : []
      ),
      fetch('https://api.github.com/users/ctkqiang/repos?per_page=100&sort=updated').then((r) =>
        r.ok ? (r.json() as Promise<RawRepo[]>) : []
      ),
    ])
      .then(([orgRaw, userRaw]) => {
        const normalize = (list: RawRepo[], fallbackOwner: string): GithubRepoStats[] =>
          list
            .filter((r) => !r.fork && !r.archived)
            .map((r) => ({
              full_name: r.full_name,
              name: r.name,
              owner: r.owner?.login || fallbackOwner,
              stargazers_count: r.stargazers_count || 0,
              forks_count: r.forks_count || 0,
              language: r.language,
              html_url: r.html_url,
              description: r.description,
              pushed_at: r.pushed_at,
            }));

        const orgClean = orgRaw
          .filter((r) => !r.archived)
          .map((r) => ({
            full_name: r.full_name,
            name: r.name,
            owner: r.owner?.login || 'NezhaCyber',
            stargazers_count: r.stargazers_count || 0,
            forks_count: r.forks_count || 0,
            language: r.language,
            html_url: r.html_url,
            description: r.description,
            pushed_at: r.pushed_at,
          }));
        const userClean = normalize(userRaw, 'ctkqiang');
        const combined = [...orgClean, ...userClean];

        if (combined.length > 0) {
          hydrate(combined, orgClean.length || 15);
          try {
            window.sessionStorage.setItem(
              CACHE_KEY,
              JSON.stringify({ ts: Date.now(), data: combined, orgCount: orgClean.length || 15 })
            );
          } catch {
            // ignore storage errors
          }
        }
      })
      .catch(() => {
        // graceful fallback to curated static star counts
      });

    return () => {
      active = false;
    };
  }, []);

  return { repoMap, orgRepoCount, totalStars, repoCount };
}
