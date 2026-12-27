/** Page sections in order. Each `id` is also the section element's id. */
export const NAV_ITEMS = [
  { id: "bio", label: "Bio", shortLabel: "Bio" },
  { id: "work", label: "Work", shortLabel: "Work" },
  { id: "projects", label: "Projects", shortLabel: "Proj" },
  { id: "skills", label: "Skills", shortLabel: "Skills" },
  { id: "contact", label: "Contact", shortLabel: "Contact" },
] as const;

export type SectionId = (typeof NAV_ITEMS)[number]["id"];
