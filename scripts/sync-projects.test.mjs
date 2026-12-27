import assert from "node:assert/strict";
import { test } from "node:test";
import {
  fetchProjects,
  hashReadme,
  normalizeHomepage,
  reposNeedingWork,
  toProject,
} from "./sync-projects.mjs";

function repo(name, overrides = {}) {
  return {
    name,
    description: null,
    url: `https://github.com/someone/${name}`,
    homepageUrl: null,
    isPrivate: false,
    owner: { login: "someone" },
    languages: { nodes: [{ name: "TypeScript" }] },
    repositoryTopics: { nodes: [{ topic: { name: "mcp" } }] },
    ...overrides,
  };
}

function fakeFetch({ nodes = [], readmes = {}, graphql }) {
  return async (url) => {
    if (url.endsWith("/graphql")) {
      return (
        graphql ??
        Response.json({ data: { user: { pinnedItems: { nodes } } } })
      );
    }
    const name = url.split("/").at(-2);
    return name in readmes
      ? new Response(readmes[name])
      : new Response("", { status: 404 });
  };
}

test("normalizeHomepage keeps web links and drops everything else", () => {
  assert.equal(normalizeHomepage("https://a.dev/x"), "https://a.dev/x");
  assert.equal(normalizeHomepage("a.dev"), "https://a.dev/");
  assert.equal(normalizeHomepage("javascript:alert(1)"), null);
  assert.equal(normalizeHomepage(""), null);
  assert.equal(normalizeHomepage(null), null);
});

test("hashReadme ignores line-ending differences and handles no README", () => {
  assert.equal(hashReadme("a\r\nb"), hashReadme("a\nb"));
  assert.notEqual(hashReadme("a"), hashReadme("b"));
  assert.equal(hashReadme(null), null);
});

test("toProject maps the GitHub fields", () => {
  assert.deepEqual(toProject(repo("one"), "hello"), {
    name: "one",
    description: null,
    url: "https://github.com/someone/one",
    homepage: null,
    languages: ["TypeScript"],
    topics: ["mcp"],
    readmeHash: hashReadme("hello"),
  });
});

test("reposNeedingWork lists only new repos and changed READMEs", () => {
  const projects = [
    { name: "same", readmeHash: "1" },
    { name: "changed", readmeHash: "2" },
    { name: "new", readmeHash: null },
  ];
  const notes = { same: { readmeHash: "1" }, changed: { readmeHash: "1" } };
  assert.deepEqual(reposNeedingWork(projects, notes), [
    { name: "changed", reason: "readme changed" },
    { name: "new", reason: "new" },
  ]);
});

test("fetchProjects keeps pin order, skips private repos, allows no README", async () => {
  const result = await fetchProjects(
    "token",
    fakeFetch({
      nodes: [repo("b"), repo("secret", { isPrivate: true }), repo("a")],
      readmes: { b: "readme b" },
    }),
  );
  assert.deepEqual(
    result.map(({ project, readme }) => [project.name, readme]),
    [
      ["b", "readme b"],
      ["a", null],
    ],
  );
});

test("fetchProjects skips this website's own repo", async () => {
  const nodes = [repo("personal-portfolio-website"), repo("a")];
  const result = await fetchProjects("token", fakeFetch({ nodes }));
  assert.deepEqual(
    result.map(({ project }) => project.name),
    ["a"],
  );
});

test("fetchProjects rejects a bad token without revealing it", async () => {
  const graphql = Response.json({ message: "Bad credentials" }, { status: 401 });
  await assert.rejects(
    fetchProjects("s3cret", fakeFetch({ graphql })),
    (error) => /401/.test(error.message) && !error.message.includes("s3cret"),
  );
});

test("fetchProjects rejects GraphQL errors", async () => {
  const graphql = Response.json({ errors: [{ message: "No such user" }] });
  await assert.rejects(
    fetchProjects("token", fakeFetch({ graphql })),
    /No such user/,
  );
});

test("fetchProjects returns an empty list when nothing public is pinned", async () => {
  const nodes = [repo("secret", { isPrivate: true })];
  assert.deepEqual(await fetchProjects("token", fakeFetch({ nodes: [] })), []);
  assert.deepEqual(await fetchProjects("token", fakeFetch({ nodes })), []);
});

test("fetchProjects rejects when a README request fails", async () => {
  const base = fakeFetch({ nodes: [repo("a")] });
  await assert.rejects(
    fetchProjects("token", (url) =>
      url.endsWith("/graphql") ? base(url) : new Response("", { status: 500 }),
    ),
    /README for a.*500/,
  );
});
