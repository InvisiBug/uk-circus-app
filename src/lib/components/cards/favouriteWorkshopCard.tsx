import type { ApiWorkshop } from "@/lib/types";

const formatTime = (value: string) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return `${String(date.getUTCHours()).padStart(2, "0")}:${String(date.getUTCMinutes()).padStart(2, "0")}`;
};

type FavouriteWorkshopCardProps = {
  workshop: ApiWorkshop;
  roomColourClass: string;
  isRemoving: boolean;
  onRemove: () => void;
};

const FavouriteWorkshopCard = ({ workshop, roomColourClass, isRemoving, onRemove }: FavouriteWorkshopCardProps) => {
  const room = workshop.location?.trim() || "Room TBA";

  return (
    <li className="flex flex-col gap-4 rounded-2xl border border-brand bg-surface/85 p-4 ring-1 ring-brand/40 sm:flex-row sm:items-center sm:justify-between sm:p-5 dark:bg-surface/85">
      <div className="min-w-0">
        <h3 className="wrap-break-word text-lg font-extrabold text-ink dark:text-ink">{workshop.name}</h3>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <span className="text-sm font-semibold text-body dark:text-body">
            {formatTime(workshop.startTime)}–{formatTime(workshop.endTime)}
          </span>
          <span className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-bold ${roomColourClass}`}>{room}</span>
        </div>
        {workshop.instructor && <p className="mt-1 text-sm text-subtle dark:text-subtle">Led by {workshop.instructor}</p>}
      </div>
      <button
        type="button"
        aria-label={`Remove ${workshop.name} from favourites`}
        disabled={isRemoving}
        onClick={onRemove}
        className="shrink-0 self-start rounded-xl border border-control-line px-4 py-2 text-sm font-extrabold text-rose-500 transition hover:bg-surface-hover disabled:cursor-wait disabled:opacity-60 sm:self-auto dark:border-control-line dark:hover:bg-surface-hover"
      >
        {isRemoving ? "Removing…" : "♥ Saved"}
      </button>
    </li>
  );
};

export default FavouriteWorkshopCard;
