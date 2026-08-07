import type { SectionId } from "@/hooks/useActiveSection";

export interface NavItem {
  id: SectionId;
  label: string;
  shortLabel: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: "bio", label: "Bio", shortLabel: "Bio" },
  { id: "experience", label: "Experience", shortLabel: "Exp" },
  { id: "work", label: "Work", shortLabel: "Work" },
  { id: "projects", label: "Projects", shortLabel: "Proj" },
  { id: "contact", label: "Contact", shortLabel: "Contact" },
];
