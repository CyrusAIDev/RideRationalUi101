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
  overallPercent: 25,
  currentMilestone: "Phase 2 — Frontend foundation shipped (Next.js, routes, mock mode, API shell, founder progress)",
  nextMilestone: "Phase 3 — Premium landing page",
  whatToTestNext: [
    "Run npm run qa — lint, typecheck, and build should pass",
    "Visit / — bright placeholder hero + separate desktop/mobile image slots",
    "Resize viewport — hero SVG crops swap at md breakpoint",
    "Spot-check /discovery, /signup, /account, /founder/progress",
  ],
  qaCommands: ["npm run lint", "npm run typecheck", "npm run build"] as const,
  founderNote:
    "Foundation is intentionally calm and copy-light. Landing comes next — optimize for desire, trust, and one clear CTA hierarchy.",
};
