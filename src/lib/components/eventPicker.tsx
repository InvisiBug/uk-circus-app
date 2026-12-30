import { useNavigate } from "react-router-dom";
import { useAppContext } from "@/lib/context";
import { formatDate } from "@/lib/helpers";

const EventPicker = ({ compact = false, onSelect }: { compact?: boolean; onSelect?: () => void }) => {
  const { event, setEvent, events } = useAppContext();
  const navigate = useNavigate();
  const test = new Date("2026-12-30T23:05:56.188Z");

  return (
    <div className={compact ? "grid gap-1" : "grid gap-4"}>
      {events.map((option) => {
        const start = option.dates.start;
        const finish = option.dates.finish;
        const dateSummary = start && finish ? (start.getTime() === finish.getTime() ? formatDate(start) : `${formatDate(start)} – ${formatDate(finish)}`) : start ? formatDate(start) : finish ? formatDate(finish) : "Dates to be announced";
        const isSelected = option.name === event.name;

        return (
          <button
            key={option._id}
            type="button"
            aria-pressed={isSelected}
            onClick={() => {
              setEvent(option.name);
              navigate("/home");
              onSelect?.();
            }}
            className={
              compact
                ? `w-full rounded-xl border px-3 py-2 text-left transition ${isSelected ? "border-[#ffbd78]/50 bg-white/10" : "border-white/10 hover:border-[#ffbd78]/30 hover:bg-white/10"}`
                : `group rounded-2xl border p-5 text-left transition hover:-translate-y-0.5 hover:shadow-lg ${isSelected ? "border-[#d96800] bg-[#fff0df]/70 dark:border-[#ff9d2f] dark:bg-[#2a211a]/70" : "border-[#d8deeb] bg-white/75 hover:bg-white dark:border-[#353535] dark:bg-[#1a1a1a]/75 dark:hover:bg-[#242424]"}`
            }
          >
            <span className="flex items-center justify-between gap-3">
              <span className={compact ? "text-sm font-extrabold text-white" : "text-lg font-extrabold text-[#14213d] dark:text-[#f5f5f5]"}>{option.name}</span>
              {isSelected && (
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
    </div>
  );
};

export default EventPicker;
