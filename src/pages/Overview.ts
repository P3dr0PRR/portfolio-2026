export const releaseSteps = ["Planned", "Building", "Testing", "Live"] as const;
export const currentStepIndex = 1;

export type ReleaseStepState = {
  isReached: boolean;
  isCurrent: boolean;
  isLastStep: boolean;
};

export function getReleaseStepState(
  index: number,
  currentStepIndex: number,
  totalSteps: number,
): ReleaseStepState {
  return {
    isReached: index <= currentStepIndex,
    isCurrent: index === currentStepIndex,
    isLastStep: index === totalSteps - 1,
  };
}

export const DataOfMilestone = [
    {date: "Dec 2026", description: "Rebuilt this portfolio from scratch"},
    {date: "Nov 2026", description: "Promoted to mid-level developer"},
    {date: "Nov 2026", description: "Started my journey as a software developer"}
];
