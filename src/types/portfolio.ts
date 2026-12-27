export interface EmploymentItem {
  company: string;
  role: string;
  period: string;
  summary: string;
}

export interface ProjectItem {
  name: string;
  description: string;
  /** The live site, when the repo has one. */
  url?: string;
  repo: string;
}

export interface ContactInfo {
  email: string;
  github: string;
  linkedin: string;
}

export interface SkillItem {
  name: string;
  icon?: string;
  detail?: string;
}

export interface SkillGroup {
  category: string;
  items: SkillItem[];
}

export interface Portfolio {
  name: string;
  title: string;
  bio: string;
  location: string;
  portrait: string;
  portraitAlt: string;
  employment: EmploymentItem[];
  projectsMaintenanceNotice?: string;
  skills: SkillGroup[];
  contact: ContactInfo;
}
