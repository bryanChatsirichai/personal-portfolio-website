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
      items: [
        { name: "English", detail: "Native level" },
        { name: "Chinese", detail: "Daily communication level" },
      ],
    },
    {
      category: "Frontend development",
      items: [
        { name: "JavaScript", icon: "javascript" },
        { name: "TypeScript", icon: "typescript" },
        { name: "HTML", icon: "html5" },
        { name: "CSS", icon: "css" },
        { name: "Node.js", icon: "nodedotjs" },
        { name: "React", icon: "react" },
        { name: "Next.js", icon: "nextdotjs" },
      ],
    },
    {
      category: "Backend",
      items: [
        { name: "Spring Boot", icon: "springboot" },
        { name: "Go", icon: "go" },
        { name: "MySQL", icon: "mysql" },
        { name: "PostgreSQL", icon: "postgresql" },
        { name: "Python", icon: "python" },
        { name: "MongoDB", icon: "mongodb" },
      ],
    },
    {
      category: "Deployment",
      items: [
        { name: "Docker", icon: "docker" },
        { name: "Kubernetes", icon: "kubernetes" },
        { name: "Jenkins", icon: "jenkins" },
        { name: "Nginx", icon: "nginx" },
      ],
    },
    {
      category: "Cloud",
      items: [{ name: "Google Cloud", icon: "googlecloud" }],
    },
  ],
  contact: {
    email: "bryan.chatsirichai@gmail.com",
    github: "https://github.com/bryanChatsirichai",
    linkedin: "https://sg.linkedin.com/in/bryan-chatsirichai-4815211b5",
  },
};
