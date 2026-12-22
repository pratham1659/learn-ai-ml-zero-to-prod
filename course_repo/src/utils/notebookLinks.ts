export const REPO_SLUG = 'pratham1659/learn-ai-ml-zero-to-prod';
export const REPO_BRANCH = 'main';

export interface NotebookLinks {
  viewUrl: string;
  downloadUrl: string;
  colabUrl: string;
}

export function getNotebookLinks(repoPath: string): NotebookLinks {
  const clean = repoPath.replace(/^\/+/, '');
  return {
    viewUrl: `https://github.com/${REPO_SLUG}/blob/${REPO_BRANCH}/${clean}`,
    downloadUrl: `https://raw.githubusercontent.com/${REPO_SLUG}/${REPO_BRANCH}/${clean}`,
    colabUrl: `https://colab.research.google.com/github/${REPO_SLUG}/blob/${REPO_BRANCH}/${clean}`,
  };
}
