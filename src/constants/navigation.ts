import type { SectionId } from "@/hooks/useActiveSection";

export interface NavItem {
  id: SectionId;
  label: string;
  shortLabel: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: "bio", label: "Bio", shortLabel: "Bio" },
  { id: "work", label: "Work", shortLabel: "Work" },
  { id: "projects", label: "Projects", shortLabel: "Proj" },
  { id: "skills", label: "Skills", shortLabel: "Skills" },
  { id: "contact", label: "Contact", shortLabel: "Contact" },
];
