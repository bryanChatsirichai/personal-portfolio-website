import type { Portfolio } from "@/types/portfolio";

export const portfolio: Portfolio = {
  name: "Bryan Chatsirichai",
  title: "Associate Software Engineer",
  bio: "I’m an Associate Software Engineer focused on full-stack web development with AI. Learning new things everyday.",
  location: "Singapore",
  portrait: "/portrait.jpg",
  portraitAlt: "Bryan Chatsirichai, associate software engineer",
  employment: [
    {
      company: "Rakuten Asia",
      role: "Full Stack Developer",
      period: "2024 — Present",
      summary:
        "Currently assigned to Rakuten Websearch team."
    },
    {
      company: "Discover Market (Intern)",
      role: "Full Stack Developer",
      period: "2024 — 2024 (6 months)",
      summary:
        "Assisted in the development and features of Discover Market's website and internal tools."
    },
    {
      company: "DSBJ - Suzhou Dongshan Precision Manufacturing (Intern)",
      role: "Full Stack Developer",
      period: "2023 — 2023 (7 months)",
      summary:
        "Assisted in the development and features of DSBJ's internal tools."
    },
    {
      company: "AIA Singapore (Intern)",
      role: "Full Stack Developer",
      period: "2022 — 2022 (4 months)",
      summary:
        "Assisted in the development and features of AIA Singapore's internal tools."
    },
  ],
  projects: [
    {
      name: "my-project",
      description: "Something I built.",
      tech: ["TypeScript"],
      url: "",
      repo: "",
    },
  ],
  // TODO: Empty string when projects are not under maintenance
  projectsMaintenanceNotice:
    "Projects are under maintenance while I reorganise this section. Check back soon.",
  skills: [
    {
      category: "Languages",
      items: ["TypeScript", "JavaScript", "Python", "Go"],
    },
    {
      category: "Frontend",
      items: ["React", "Next.js", "HTML", "CSS", "SCSS"],
    },
    {
      category: "Backend",
      items: ["Node.js", "REST APIs", "GraphQL", "PostgreSQL"],
    },
    {
      category: "Tools",
      items: ["Git", "Docker", "CI/CD", "AWS"],
    },
  ],
  contact: {
    email: "hello@alexchen.dev",
    github: "https://github.com/bryanChatsirichai",
    linkedin: "https://linkedin.com/in/example",
  },
};
