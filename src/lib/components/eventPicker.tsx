import { useAppContext } from "@/lib/context";
import { formatDate } from "@/lib/helpers";
import { useNavigate } from "react-router-dom";
import type { Event } from "@/lib/types";

type EventGroup = "Past" | "Current" | "Upcoming";

const eventGroupOrder: EventGroup[] = ["Current", "Upcoming", "Past"];

function calendarDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
}

function getEventGroup(option: Event, today: number): EventGroup {
  const start = option.dates.start ? calendarDay(option.dates.start) : undefined;
  const finish = option.dates.finish ? calendarDay(option.dates.finish) : start;

  if (finish !== undefined && finish < today) return "Past";
  if (start !== undefined && start > today) return "Upcoming";
  if (start !== undefined && start <= today) return "Current";
  return "Upcoming";
}

const EventPicker = ({ compact = false, onSelect, navigateOnSelect = false, showSelected = true }: { compact?: boolean; onSelect?: () => void; navigateOnSelect?: boolean; showSelected?: boolean }) => {
  const { event, setEvent, events } = useAppContext();
  const navigate = useNavigate();
  const today = calendarDay(new Date());
  const groupedEvents = eventGroupOrder
    .map((group) => ({
      group,
      events: events.filter((option) => getEventGroup(option, today) === group),
    }))
    .filter(({ events: groupEvents }) => groupEvents.length > 0);

  return (
    <div className={compact ? "grid gap-1" : "grid gap-4"}>
      {groupedEvents.map(({ group, events: groupEvents }) => (
        <section key={group} className={compact ? "grid gap-1" : "grid gap-3"} aria-label={`${group} events`}>
          <h2 className={compact ? "px-3 pt-3 text-[0.65rem] font-extrabold uppercase tracking-[0.16em] text-inverse/50" : "text-sm font-extrabold uppercase tracking-[0.16em] text-accent-muted dark:text-accent-muted"}>
            {group}
          </h2>
          {groupEvents.map((option) => {
        const optionId = option._id ?? option.id;
        const start = option.dates.start;
        const finish = option.dates.finish;
        const dateSummary = start && finish ? (start.getTime() === finish.getTime() ? formatDate(start) : `${formatDate(start)} – ${formatDate(finish)}`) : start ? formatDate(start) : finish ? formatDate(finish) : "Dates to be announced";
        const isSelected = Boolean(optionId && optionId === event._id);
        const showSelectedState = isSelected && showSelected;

        return (
          <button
            key={optionId ?? option.name}
            type="button"
            aria-pressed={isSelected}
            onClick={() => {
              if (optionId) setEvent(optionId);
              onSelect?.();
              if (optionId && navigateOnSelect) navigate("/home");
            }}
            className={
              compact
                ? `w-full rounded-xl border px-3 py-2 text-left transition ${showSelectedState ? "border-brand-highlight/50 bg-inverse/10" : "border-inverse/10 hover:border-brand-highlight/30 hover:bg-inverse/10"}`
                : `group rounded-2xl border p-5 text-left transition hover:-translate-y-0.5 hover:shadow-elevated ${showSelectedState ? "border-brand bg-brand-soft/70 dark:border-brand dark:bg-brand-soft/70" : "border-line bg-surface/75 hover:bg-surface dark:border-line dark:bg-surface/75 dark:hover:bg-surface-hover"}`
            }
          >
            <span className="flex items-center justify-between gap-3">
              <span className={compact ? "text-sm font-extrabold text-inverse" : "text-lg font-extrabold text-ink dark:text-ink"}>{option.name}</span>
              {showSelectedState && (
                <span className={`shrink-0 rounded-full px-2 py-1 text-[0.6rem] font-extrabold uppercase tracking-wide ${compact ? "bg-brand-highlight/15 text-brand-highlight" : "bg-brand/10 text-brand-highlight dark:bg-brand/10 dark:text-brand-highlight"}`}>
                  Selected
                </span>
              )}
            </span>
            <span className={`block ${compact ? "mt-0.5 text-xs text-inverse/65" : "mt-2 text-sm leading-6 text-body dark:text-body"}`}>{compact ? dateSummary : option.description}</span>
            {!compact && <span className="mt-3 block text-xs font-bold text-accent-muted dark:text-accent-muted">{dateSummary}</span>}
          </button>
        );
          })}
        </section>
      ))}
    </div>
  );
};

export default EventPicker;
