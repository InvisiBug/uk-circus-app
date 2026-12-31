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
          <h2 className={compact ? "px-3 pt-3 text-[0.65rem] font-extrabold uppercase tracking-[0.16em] text-white/50" : "text-sm font-extrabold uppercase tracking-[0.16em] text-[#80649a] dark:text-[#c5a9dc]"}>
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
                ? `w-full rounded-xl border px-3 py-2 text-left transition ${showSelectedState ? "border-[#ffbd78]/50 bg-white/10" : "border-white/10 hover:border-[#ffbd78]/30 hover:bg-white/10"}`
                : `group rounded-2xl border p-5 text-left transition hover:-translate-y-0.5 hover:shadow-lg ${showSelectedState ? "border-[#d96800] bg-[#fff0df]/70 dark:border-[#ff9d2f] dark:bg-[#2a211a]/70" : "border-[#d8deeb] bg-white/75 hover:bg-white dark:border-[#353535] dark:bg-[#1a1a1a]/75 dark:hover:bg-[#242424]"}`
            }
          >
            <span className="flex items-center justify-between gap-3">
              <span className={compact ? "text-sm font-extrabold text-white" : "text-lg font-extrabold text-[#14213d] dark:text-[#f5f5f5]"}>{option.name}</span>
              {showSelectedState && (
                <span className={`shrink-0 rounded-full px-2 py-1 text-[0.6rem] font-extrabold uppercase tracking-wide ${compact ? "bg-[#ffbd78]/15 text-[#ffbd78]" : "bg-[#d96800]/10 text-[#a34d00] dark:bg-[#ff9d2f]/10 dark:text-[#ffbd78]"}`}>
                  Selected
                </span>
              )}
            </span>
            <span className={`block ${compact ? "mt-0.5 text-xs text-white/65" : "mt-2 text-sm leading-6 text-[#4f5d75] dark:text-[#bdbdbd]"}`}>{compact ? dateSummary : option.description}</span>
            {!compact && <span className="mt-3 block text-xs font-bold text-[#80649a] dark:text-[#c5a9dc]">{dateSummary}</span>}
          </button>
        );
          })}
        </section>
      ))}
    </div>
  );
};

export default EventPicker;
