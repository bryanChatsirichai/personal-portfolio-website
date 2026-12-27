import type { ComponentType } from "react";
import { BrowserAutomationExplainer } from "./Mcp_Browser_Automation/BrowserAutomationExplainer";
import { CourseworkFigure } from "./My_NTU_Univerity_Projects_Hub/CourseworkFigure";
import { SidebarExplainer } from "./chrome_sidebar_extension/SidebarExplainer";
import { PrReviewerExplainer } from "./github_agentic_pr_reviewer/PrReviewerExplainer";

/** Keyed by GitHub repo name. */
export const explainers: Partial<
  Record<string, ComponentType<{ playing: boolean }>>
> = {
  Mcp_Browser_Automation: BrowserAutomationExplainer,
  My_NTU_Univerity_Projects_Hub: CourseworkFigure,
  chrome_sidebar_extension: SidebarExplainer,
  github_agentic_pr_reviewer: PrReviewerExplainer,
};
