import { useAppContext } from "@/lib/context";
import { getEventGroup, calendarDay } from "@/lib/helpers";
import { useNavigate } from "react-router-dom";
import type { EventGroup } from "@/lib/types";
import EventCard from "./cards/eventCard";

const eventGroupOrder: EventGroup[] = ["Current", "Upcoming", "Past"];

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
          <h2 className={compact ? "px-3 pt-3 text-[0.65rem] font-extrabold uppercase tracking-[0.16em] text-inverse/50" : "text-sm font-extrabold uppercase tracking-[0.16em] text-accent-muted dark:text-accent-muted"}>{group}</h2>

          {groupEvents.map((option) => {
            const optionId = option._id ?? option.id;
            const isSelected = Boolean(optionId && optionId === event._id);

            return (
              <EventCard
                key={optionId ?? option.name}
                event={option}
                compact={compact}
                isSelected={isSelected}
                showSelected={showSelected}
                onClick={() => {
                  if (optionId) setEvent(optionId);
                  onSelect?.();
                  if (optionId && navigateOnSelect) navigate("/home");
                }}
              />
            );
          })}
        </section>
      ))}
    </div>
  );
};

export default EventPicker;
