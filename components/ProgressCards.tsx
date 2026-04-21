import { GlassCard } from "@/components/GlassCard";
import { clamp, formatPercent } from "@/lib/utils";

const MILESTONES = [0.25, 0.5, 0.75, 1];

type ProgressCardsProps = {
  percentage: number;
};

export function ProgressCards({ percentage }: ProgressCardsProps) {
  const boundedPercentage = clamp(percentage, 0, 1);
  const remaining = 1 - boundedPercentage;
  const nextMilestone = MILESTONES.find((milestone) => milestone > boundedPercentage);

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <GlassCard>
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-ocean-100/65">
          Remaining
        </p>
        <div className="mt-4 flex items-end justify-between gap-4">
          <div>
            <p className="font-display text-4xl font-semibold text-white">
              {formatPercent(remaining)}
            </p>
            <p className="mt-2 text-sm text-ocean-100/68">
              Still left before the family reaches the ship.
            </p>
          </div>
        </div>
      </GlassCard>

      <GlassCard>
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-ocean-100/65">
          Next Milestone
        </p>
        <div className="mt-4">
          <p className="font-display text-4xl font-semibold text-white">
            {nextMilestone ? formatPercent(nextMilestone) : "100%"}
          </p>
          <p className="mt-2 text-sm text-ocean-100/68">
            {nextMilestone
              ? "The next marker on the road to departure."
              : "All visible milestones are unlocked."}
          </p>
        </div>
      </GlassCard>
    </div>
  );
}
