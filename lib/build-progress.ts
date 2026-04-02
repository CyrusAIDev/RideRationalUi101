/**
 * Single source for /founder/progress — update as milestones ship.
 * Keep in sync with 07_BUILD_PLAN_AND_PROGRESS.md.
 */

export interface BuildProgress {
  overallPercent: number;
  currentMilestone: string;
  nextMilestone: string;
  whatToTestNext: string[];
  qaCommands: readonly string[];
  founderNote: string;
}

export const buildProgress: BuildProgress = {
  overallPercent: 45,
  currentMilestone: "Phase 3 — Premium image-led landing page shipped (10 sections, desktop/mobile slots, motion)",
  nextMilestone: "Phase 4 — Discovery flow + teaser value page",
  whatToTestNext: [
    "Run npm run qa — lint, typecheck, and build should pass",
    "Visit / — hero overlay, trust strip, how it works, sweet-spot, contrast, categories, teaser CTA, FAQ, trial, final CTA",
    "Resize viewport — hero and category slots swap at md breakpoint; scan motion on scroll",
    "Confirm CTAs route to /discovery and /signup; footer shows API mode",
  ],
  qaCommands: ["npm run lint", "npm run typecheck", "npm run build"] as const,
  founderNote:
    "Landing is bright, concise, and image-led — swap SVG slots for photography when assets are ready without changing layout contracts.",
};
