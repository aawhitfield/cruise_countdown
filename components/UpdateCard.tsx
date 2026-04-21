import { GlassCard } from "@/components/GlassCard";

function isValidDate(value: string) {
  return !Number.isNaN(new Date(value).getTime());
}

function toRelativeStatus(lastUpdated: string) {
  if (!lastUpdated || !isValidDate(lastUpdated)) {
    return "Awaiting first update";
  }

  const diffMs = Date.now() - new Date(lastUpdated).getTime();
  const diffHours = Math.max(0, Math.floor(diffMs / (1000 * 60 * 60)));

  if (diffHours < 24) {
    return "Updated recently";
  }

  if (diffHours < 24 * 7) {
    return "Updated this week";
  }

  return "Earlier update";
}
type UpdateCardProps = {
  lastUpdated: string;
  message: string;
};

export function UpdateCard({ lastUpdated, message }: UpdateCardProps) {
  const hasDate = Boolean(lastUpdated && isValidDate(lastUpdated));
  const formattedDate = hasDate
    ? new Intl.DateTimeFormat("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      }).format(new Date(lastUpdated))
    : "No updates yet";
  const statusLabel = toRelativeStatus(lastUpdated);

  return (
    <GlassCard className="relative h-full overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-28 bg-[radial-gradient(circle_at_top,rgba(247,221,174,0.12),transparent_70%)]" />
      <div className="relative flex h-full flex-col">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-ocean-100/65">
              Last Update
            </p>
            <p className="mt-4 font-display text-3xl font-semibold text-white">
              {formattedDate}
            </p>
          </div>
          <span className="rounded-full border border-white/10 bg-white/6 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-ocean-100/68">
            {statusLabel}
          </span>
        </div>

        <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ocean-100/58">
            Captain&apos;s Note
          </p>
          <p className="mt-3 text-sm leading-7 text-ocean-100/74">
            {message || "A new note will appear here after the next admin update."}
          </p>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ocean-100/58">
              Status
            </p>
            <p className="mt-2 text-sm text-white">
              {hasDate ? "Progress is actively being tracked." : "Waiting for the first family update."}
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ocean-100/58">
              Next Refresh
            </p>
            <p className="mt-2 text-sm text-white">
              Update the admin page anytime savings change.
            </p>
          </div>
        </div>
      </div>
    </GlassCard>
  );
}
