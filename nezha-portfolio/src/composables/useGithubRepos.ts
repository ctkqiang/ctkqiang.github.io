import { ref, onMounted } from 'vue';
import type { GithubRepo } from '../types';

const GITHUB_USERNAME = 'ctkqiang';
const GITHUB_API_BASE = 'https://api.github.com';

export function useGithubRepos() {
  const repos = ref<GithubRepo[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  async function fetchRepos(sort = 'updated', perPage = 30) {
    loading.value = true;
    error.value = null;

    try {
      const response = await fetch(
        `${GITHUB_API_BASE}/users/${GITHUB_USERNAME}/repos?sort=${sort}&per_page=${perPage}`
      );

      if (!response.ok) {
        throw new Error(`GitHub API error: ${response.status}`);
      }

      const data = await response.json();
      repos.value = data.filter((repo: GithubRepo) => !repo.fork && !repo.archived);
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to fetch repos';
      console.error('Error fetching GitHub repos:', err);
    } finally {
      loading.value = false;
    }
  }

  onMounted(() => {
    fetchRepos();
  });

  return {
    repos,
    loading,
    error,
    fetchRepos
  };
}
