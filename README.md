# personal-portfolio-website

Bryan Chatsirichai's portfolio, built with Next.js, React and SCSS Modules.

Live site: https://personal-portfolio-website-dusky-nine.vercel.app

## Run it locally

You need Node.js 24. Check yours with `node -v`.

1. Install the packages: `npm install`
2. Copy `.env.example` to `.env.local` and fill in the values you need:

   | Variable | Needed for |
   |---|---|
   | `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`, `NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` | The contact form |
   | `GITHUB_TOKEN` | Refreshing the projects. Use a fine-grained token with public read-only access. Not needed on Vercel. |

3. Start the site with `npm run dev` and open http://localhost:3000

Put real values only in `.env.local`, which git ignores. `.env.example` is public.

## Commands

Run these in a terminal:

| Command | What it does |
|---|---|
| `npm run dev` | Starts the site locally from scratch, with no saved cache, and updates it as you edit |
| `npm run build` | Builds the production site from the project data already saved here. Does not contact GitHub's API. |
| `npm run start` | Serves the production build locally |
| `npm run lint` | Checks the code for problems |
| `npm test` | Tests the project sync script |
| `npm run projects:sync` | Fetches the pinned repos from GitHub and updates the list, order, links and languages. Uses no AI. |

Type these in [Claude Code](https://claude.com/claude-code), with this project open:

| Command | What it does |
|---|---|
| `/refresh-projects` | Runs the sync, then writes a summary and visual for each new repo and corrects those whose README changed |
| `/refresh-projects <repo-name>` | Also redesigns the visual for that one repo |

## Update the projects

The Projects section shows the repos pinned on
[GitHub](https://github.com/bryanChatsirichai). It changes only when you refresh
it and push:

1. Change your pins or a repo's README on GitHub.
2. Run `/refresh-projects` in Claude Code. If you only removed or reordered pins,
   `npm run projects:sync` is enough.
3. Preview the result with `npm run dev`.
4. Commit and push.

Good to know:

- This repo is always skipped, because visitors are already on the site.
- With nothing pinned, the section links to GitHub instead.
- If the sync prints `Needs work: <repo>`, run `/refresh-projects` to finish it.

### Where things are

| Path | Contents |
|---|---|
| `src/data/projects.generated.json` | Repo details from GitHub. Written by the sync, so don't edit it. |
| `src/data/project-notes.json` | The summary for each project |
| `src/components/Projects/explainers/` | The visual for each project |
| `.claude/skills/refresh-projects/` | The instructions and approved look that `/refresh-projects` follows |
| `DESIGN.md` | The site's design rules |

## Troubleshooting

**The local site looks out of date or keeps refreshing.** Stop the server with
Ctrl+C, delete the `.next` folder, then run `npm run dev` again.

**The build fails with `next/font/google queries have exactly one entry`.** This
is an occasional [Next.js bug](https://github.com/vercel/next.js/issues/99114),
fixed in 16.4.3. Run the build again, or upgrade Next.js.
