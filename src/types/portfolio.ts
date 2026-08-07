export interface ExperienceItem {
  period: string;
  title: string;
  description: string;
  highlights: string[];
}

export interface EmploymentItem {
  company: string;
  role: string;
  period: string;
  summary: string;
}

export interface ProjectItem {
  name: string;
  description: string;
  tech: string[];
  url: string;
  repo: string;
}

export interface ContactInfo {
  email: string;
  github: string;
  linkedin: string;
}

export interface Portfolio {
  name: string;
  title: string;
  bio: string;
  location: string;
  portrait: string;
  portraitAlt: string;
  experiences: ExperienceItem[];
  employment: EmploymentItem[];
  projects: ProjectItem[];
  contact: ContactInfo;
}
