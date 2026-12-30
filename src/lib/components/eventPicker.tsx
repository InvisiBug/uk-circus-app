import { useNavigate } from "react-router-dom";
import { eventOptions } from "@/data/events";
import { useAppContext } from "@/lib/context";
import { formatDate } from "@/lib/helpers";

const EventPicker = ({ compact = false, onSelect }: { compact?: boolean; onSelect?: () => void }) => {
  const { event, setEvent } = useAppContext();
  const navigate = useNavigate();

  return (
    <div className={compact ? "grid gap-1" : "grid gap-4 sm:grid-cols-2 lg:grid-cols-3"}>
      {eventOptions.map((option) => {
        const dates = [...new Set(option.workshops.map((workshop) => workshop.date).filter(Boolean))].sort();
        const dateSummary = dates.length === 0 ? "Dates to be announced" : dates.length === 1 ? formatDate(dates[0]) : `${formatDate(dates[0])} – ${formatDate(dates[dates.length - 1])}`;
        const isSelected = option.id === event;

        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={isSelected}
            onClick={() => {
              setEvent(option.id);
              navigate("/workshops");
              onSelect?.();
            }}
            className={compact
              ? `w-full rounded-xl border px-3 py-2 text-left transition ${isSelected ? "border-[#d96800] bg-[#fff0df] dark:border-[#ff9d2f] dark:bg-[#2a211a]" : "border-[#d8deeb] hover:bg-[#eef2ff] dark:border-[#353535] dark:hover:bg-[#242424]"}`
              : `group rounded-2xl border p-5 text-left transition hover:-translate-y-0.5 hover:shadow-lg ${isSelected ? "border-[#d96800] bg-[#fff0df]/70 dark:border-[#ff9d2f] dark:bg-[#2a211a]/70" : "border-[#d8deeb] bg-white/75 hover:bg-white dark:border-[#353535] dark:bg-[#1a1a1a]/75 dark:hover:bg-[#242424]"}`}
          >
            <span className="flex items-center justify-between gap-3">
              <span className={compact ? "text-sm font-extrabold text-[#14213d] dark:text-[#f5f5f5]" : "text-lg font-extrabold text-[#14213d] dark:text-[#f5f5f5]"}>{option.name}</span>
              {isSelected && <span className="shrink-0 rounded-full bg-[#d96800]/10 px-2 py-1 text-[0.6rem] font-extrabold uppercase tracking-wide text-[#a34d00] dark:bg-[#ff9d2f]/10 dark:text-[#ffbd78]">Selected</span>}
            </span>
            <span className={`block text-[#4f5d75] dark:text-[#bdbdbd] ${compact ? "mt-0.5 text-xs" : "mt-2 text-sm leading-6"}`}>{compact ? `${option.workshops.length} sessions · ${dates.length} days` : option.description}</span>
            {!compact && <span className="mt-3 block text-xs font-bold text-[#80649a] dark:text-[#c5a9dc]">{dateSummary}</span>}
          </button>
        );
      })}
    </div>
  );
};

export default EventPicker;
