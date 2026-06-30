import { useEffect, useState } from "react";
import type { GitHubRepo, GitHubUser } from "../types";
import { GITHUB_USERNAME } from "../utils/constants";

interface GitHubStatsState {
  user: GitHubUser | null;
  repos: GitHubRepo[];
  loading: boolean;
  error: string | null;
}

export function useGitHubStats() {
  const [state, setState] = useState<GitHubStatsState>({
    user: null,
    repos: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    let cancelled = false;

    async function fetchStats() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${GITHUB_USERNAME}`),
          fetch(
            `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`
          ),
        ]);

        if (!userRes.ok || !reposRes.ok) {
          throw new Error("Unable to fetch GitHub data");
        }

        const user: GitHubUser = await userRes.json();
        const repos: GitHubRepo[] = await reposRes.json();

        if (!cancelled) {
          setState({ user, repos, loading: false, error: null });
        }
      } catch (err) {
        if (!cancelled) {
          setState({
            user: null,
            repos: [],
            loading: false,
            error: err instanceof Error ? err.message : "Something went wrong",
          });
        }
      }
    }

    fetchStats();
    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}
