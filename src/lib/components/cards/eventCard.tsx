import { formatDate } from "@/lib/helpers";
import type { Event } from "@/lib/types";

type EventCardProps = {
  event: Event;
  compact?: boolean;
  isSelected?: boolean;
  showSelected?: boolean;
  onClick?: () => void;
};

const EventCard = ({ event, compact = false, isSelected = false, showSelected = true, onClick }: EventCardProps) => {
  const start = event.dates.start;
  const finish = event.dates.finish;
  const dateSummary = start && finish
    ? start.getTime() === finish.getTime()
      ? formatDate(start)
      : `${formatDate(start)} – ${formatDate(finish)}`
    : start
      ? formatDate(start)
      : finish
        ? formatDate(finish)
        : "Dates to be announced";
  const showSelectedState = isSelected && showSelected;

  return (
    <button
      type="button"
      aria-pressed={isSelected}
      onClick={onClick}
      className={
        compact
          ? `w-full rounded-xl border px-3 py-2 text-left transition ${showSelectedState ? "border-brand-highlight/50 bg-inverse/10" : "border-inverse/10 hover:border-brand-highlight/30 hover:bg-inverse/10"}`
          : `group rounded-2xl border p-5 text-left transition hover:-translate-y-0.5 hover:shadow-elevated ${showSelectedState ? "border-brand bg-brand-soft/70 dark:border-brand dark:bg-brand-soft/70" : "border-line bg-surface/75 hover:bg-surface dark:border-line dark:bg-surface/75 dark:hover:bg-surface-hover"}`
      }
    >
      <span className="flex items-center justify-between gap-3">
        <span className={compact ? "text-sm font-extrabold text-inverse" : "text-lg font-extrabold text-ink dark:text-ink"}>{event.name}</span>
        {showSelectedState && (
          <span className={`shrink-0 rounded-full px-2 py-1 text-[0.6rem] font-extrabold uppercase tracking-wide ${compact ? "bg-brand-highlight/15 text-brand-highlight" : "bg-brand/10 text-brand-highlight dark:bg-brand/10 dark:text-brand-highlight"}`}>
            Selected
          </span>
        )}
      </span>
      <span className={`block ${compact ? "mt-0.5 text-xs text-inverse/65" : "mt-2 text-sm leading-6 text-body dark:text-body"}`}>
        {compact ? dateSummary : event.description}
      </span>
      {!compact && <span className="mt-3 block text-xs font-bold text-accent-muted dark:text-accent-muted">{dateSummary}</span>}
    </button>
  );
};

export default EventCard;
