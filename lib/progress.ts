import { CruiseProgress, ProgressDocument } from "@/lib/types";
import { clamp } from "@/lib/utils";

export function toCruiseProgress(progress: ProgressDocument): CruiseProgress {
  const goal = progress.goal > 0 ? progress.goal : 1;

  return {
    ...progress,
    goal,
    percentage: clamp(progress.totalSaved / goal, 0, 1),
  };
}
