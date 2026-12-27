import { createHash } from "node:crypto";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const GITHUB_USER = "bryanChatsirichai";
// Visitors are already looking at this one, so a card for it adds nothing.
const THIS_SITE_REPO = "personal-portfolio-website";
const DATA_FILE = new URL("../src/data/projects.generated.json", import.meta.url);
const NOTES_FILE = new URL("../src/data/project-notes.json", import.meta.url);
const README_DIR = new URL("../.cache/projects/", import.meta.url);

// GitHub allows at most six pinned items.
const PINNED_QUERY = `
  query ($login: String!) {
    user(login: $login) {
      pinnedItems(first: 6, types: [REPOSITORY]) {
        nodes {
          ... on Repository {
            name
            description
            url
            homepageUrl
            isPrivate
            owner { login }
            languages(first: 5, orderBy: { field: SIZE, direction: DESC }) {
              nodes { name }
            }
            repositoryTopics(first: 5) {
              nodes { topic { name } }
            }
          }
        }
      }
    }
  }
`;

/** Returns an absolute http(s) URL, or null when the value isn't a web link. */
export function normalizeHomepage(value) {
  const trimmed = value?.trim();
  if (!trimmed) return null;
  // GitHub accepts homepages without a scheme, which a browser would treat as
  // a path on this site.
  const hasScheme = /^[a-z][a-z\d+.-]*:/i.test(trimmed);
  const candidate = hasScheme ? trimmed : `https://${trimmed}`;
  if (!URL.canParse(candidate)) return null;
  const url = new URL(candidate);
  return ["http:", "https:"].includes(url.protocol) ? url.href : null;
}

export function hashReadme(text) {
  if (text === null) return null;
  return createHash("sha256")
    .update(text.replaceAll("\r\n", "\n"))
    .digest("hex");
}

export function toProject(node, readme) {
  return {
    name: node.name,
    description: node.description,
    url: node.url,
    homepage: normalizeHomepage(node.homepageUrl),
    languages: node.languages.nodes.map((language) => language.name),
    topics: node.repositoryTopics.nodes.map(({ topic }) => topic.name),
    readmeHash: hashReadme(readme),
  };
}

export function reposNeedingWork(projects, notes) {
  return projects.flatMap(({ name, readmeHash }) => {
    const note = notes[name];
    if (!note) return [{ name, reason: "new" }];
    if (note.readmeHash !== readmeHash) {
      return [{ name, reason: "readme changed" }];
    }
    return [];
  });
}

async function fetchPinnedRepos(token, fetchImpl) {
  const response = await fetchImpl("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify({
      query: PINNED_QUERY,
      variables: { login: GITHUB_USER },
    }),
  });
  if (!response.ok) {
    throw new Error(
      `GitHub returned ${response.status} for the pinned repos. Check that GITHUB_TOKEN is valid and not expired.`,
    );
  }
  const { data, errors } = await response.json();
  if (errors?.length) {
    throw new Error(`GitHub: ${errors.map((e) => e.message).join("; ")}`);
  }
  return data.user.pinnedItems.nodes;
}

/** Returns the README text, or null when the repo has none. */
async function fetchReadme({ owner, name }, token, fetchImpl) {
  const response = await fetchImpl(
    `https://api.github.com/repos/${owner.login}/${name}/readme`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github.raw+json",
      },
    },
  );
  if (response.status === 404) return null;
  if (!response.ok) {
    throw new Error(`README for ${name}: GitHub returned ${response.status}.`);
  }
  return response.text();
}

/**
 * Returns public pinned repos in pin order, each with its README text or null,
 * leaving out this website's own repo. The list is empty when none remain. Throws on any API error.
 */
export async function fetchProjects(token, fetchImpl = fetch) {
  const pinned = await fetchPinnedRepos(token, fetchImpl);
  const shown = pinned.filter(
    (node) => !node.isPrivate && node.name !== THIS_SITE_REPO,
  );
  return Promise.all(
    shown.map(async (node) => {
      const readme = await fetchReadme(node, token, fetchImpl);
      return { project: toProject(node, readme), readme };
    }),
  );
}

async function main() {
  const token = process.env.GITHUB_TOKEN?.trim();
  if (!token) {
    throw new Error("GITHUB_TOKEN is empty. Add it to .env.local.");
  }

  const results = await fetchProjects(token);
  const projects = results.map(({ project }) => project);
  const notes = JSON.parse(await readFile(NOTES_FILE, "utf8"));

  await rm(README_DIR, { recursive: true, force: true });
  await mkdir(README_DIR, { recursive: true });
  for (const { project, readme } of results) {
    if (readme !== null) {
      await writeFile(new URL(`${project.name}.md`, README_DIR), readme);
    }
  }
  await writeFile(DATA_FILE, `${JSON.stringify(projects, null, 2)}\n`);

  console.log(`Synced ${projects.length} pinned repos.`);
  const pending = reposNeedingWork(projects, notes);
  if (pending.length === 0) {
    console.log("Notes and explainers are up to date.");
  }
  for (const { name, reason } of pending) {
    console.log(`Needs work: ${name} (${reason})`);
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main().catch((error) => {
    console.error(`Sync failed, project data unchanged. ${error.message}`);
    process.exitCode = 1;
  });
}
