import type { Portfolio } from "@/types/portfolio";

export const portfolio: Portfolio = {
  name: "Alex Chen",
  title: "Software Engineer",
  bio: "I build reliable systems and thoughtful interfaces — from distributed backends to the pixels people interact with. Currently focused on developer tooling and performance at scale.",
  location: "San Francisco, CA",
  portrait: "/portrait.jpg",
  portraitAlt: "Alex Chen, software engineer",
  experiences: [
    {
      period: "2024 — Present",
      title: "Platform engineering focus",
      description:
        "Leading infrastructure modernization and internal developer experience initiatives across a 40-person engineering org.",
      highlights: [
        "Reduced CI pipeline times by 60% through caching and parallelization",
        "Designed observability stack adopted by 12 product teams",
        "Mentored 4 engineers through staff-level promotion tracks",
      ],
    },
    {
      period: "2022 — 2024",
      title: "Full-stack product delivery",
      description:
        "Shipped customer-facing features end-to-end, from API design through React frontends serving 2M+ monthly users.",
      highlights: [
        "Built real-time collaboration features with WebSockets and CRDTs",
        "Cut page load times by 40% via code splitting and edge caching",
        "Introduced TypeScript across a legacy JavaScript codebase",
      ],
    },
    {
      period: "2020 — 2022",
      title: "Early career foundations",
      description:
        "Grew from intern to mid-level engineer by owning critical path services and learning to write code others can maintain.",
      highlights: [
        "Owned payment processing microservice handling $50M+ annually",
        "Contributed to open-source GraphQL tooling (500+ GitHub stars)",
        "Led migration from monolith to service-oriented architecture",
      ],
    },
  ],
  employment: [
    {
      company: "Linear Systems",
      role: "Senior Software Engineer",
      period: "2024 — Present",
      summary:
        "Platform team. Building internal developer tools, CI/CD pipelines, and observability infrastructure for 200+ engineers.",
    },
    {
      company: "Meridian Labs",
      role: "Software Engineer II",
      period: "2021 — 2024",
      summary:
        "Product engineering. Shipped core collaboration features, owned frontend architecture, and led performance initiatives.",
    },
    {
      company: "Startup Co",
      role: "Software Engineer",
      period: "2019 — 2021",
      summary:
        "Full-stack generalist at a Series A startup. Built MVP features, established engineering practices, and scaled the team from 3 to 15.",
    },
    {
      company: "University Research Lab",
      role: "Research Assistant",
      period: "2018 — 2019",
      summary:
        "Developed ML pipeline tools for NLP research. Published one paper at ACL workshop on efficient transformer inference.",
    },
  ],
  projects: [
    {
      name: "devgraph",
      description:
        "CLI tool that maps codebase dependencies into an interactive graph. Used by 3 teams internally for onboarding.",
      tech: ["TypeScript", "Rust", "D3.js"],
      url: "https://example.com/devgraph",
      repo: "https://github.com/example/devgraph",
    },
    {
      name: "cachekit",
      description:
        "Edge-aware caching library for Next.js with stale-while-revalidate semantics and automatic cache key generation.",
      tech: ["TypeScript", "Next.js", "Redis"],
      url: "https://example.com/cachekit",
      repo: "https://github.com/example/cachekit",
    },
    {
      name: "signalboard",
      description:
        "Real-time incident dashboard aggregating alerts from PagerDuty, Datadog, and Slack into a single war-room view.",
      tech: ["React", "Node.js", "WebSockets"],
      url: "https://example.com/signalboard",
      repo: "https://github.com/example/signalboard",
    },
    {
      name: "typescale",
      description:
        "Design-token generator that outputs CSS, SCSS, and Tailwind config from a single JSON schema.",
      tech: ["TypeScript", "SCSS"],
      url: "https://example.com/typescale",
      repo: "https://github.com/example/typescale",
    },
  ],
  contact: {
    email: "hello@alexchen.dev",
    github: "https://github.com/example",
    linkedin: "https://linkedin.com/in/example",
  },
};
