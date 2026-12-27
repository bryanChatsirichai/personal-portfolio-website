import type { ProjectItem } from "@/types/portfolio";
import notesByRepo from "./project-notes.json";
import pinnedRepos from "./projects.generated.json";

interface PinnedRepo {
  name: string;
  description: string | null;
  url: string;
  homepage: string | null;
  languages: string[];
  topics: string[];
}

interface ProjectNote {
  summary: string;
  readmeHash: string | null;
  explainer: boolean;
}

// Typed explicitly because an empty JSON list is inferred as never[], which
// would fail the build when nothing is pinned.
const repos: PinnedRepo[] = pinnedRepos;

// A newly pinned repo has no entry until /refresh-projects writes one.
const notes: Partial<Record<string, ProjectNote>> = notesByRepo;

export const projects: ProjectItem[] = repos.map((repo) => {
  const note = notes[repo.name];
  return {
    name: repo.name,
    description: note?.summary ?? repo.description ?? "",
    tech: [...repo.languages, ...repo.topics],
    url: repo.homepage ?? undefined,
    repo: repo.url,
    explainer: note?.explainer ?? false,
  };
});
