import { useState } from "react";
import { Link } from "react-router-dom";
import { FormMessage } from "@/lib/components";
import { useAppContext, useWorkshopContext } from "@/lib/context";
import { formatDate } from "@/lib/helpers";

const formatTime = (value: string) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return `${String(date.getUTCHours()).padStart(2, "0")}:${String(date.getUTCMinutes()).padStart(2, "0")}`;
};

const FavouritesPage = () => {
  const { event, user, setWorkshopFavourite } = useAppContext();
  const { workshops, isLoadingWorkshops } = useWorkshopContext();
  const [error, setError] = useState("");
  const [removingId, setRemovingId] = useState<string | null>(null);

  const selectedEventId = event._id ?? event.id ?? "";
  const favouriteIds = new Set(user?.favouriteWorkshopIds[selectedEventId] ?? []);
  const favouriteWorkshops = workshops.filter((workshop) => favouriteIds.has(workshop.id));
  const hasSelectedEvent = Boolean(selectedEventId);

  const removeFavourite = async (workshopId: string) => {
    setRemovingId(workshopId);
    setError("");
    try {
      await setWorkshopFavourite(selectedEventId, workshopId, false);
    } catch (removeError: unknown) {
      setError(removeError instanceof Error ? removeError.message : "Could not remove this favourite.");
    } finally {
      setRemovingId(null);
    }
  };

  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-8 sm:py-14" aria-labelledby="favourites-title">
      <header className="mb-8">
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand dark:text-brand">Your schedule</p>
        <h1 id="favourites-title" className="mt-2 text-4xl font-black tracking-tight text-ink dark:text-ink">
          Favourite workshops
        </h1>
        <p className="mt-3 leading-7 text-body dark:text-body">Saved workshops for {event.name || "the selected event"}.</p>
      </header>

      {!user && (
        <FormMessage kind="notice">
          <Link to="/login" className="underline underline-offset-4">Log in</Link> to save and view your favourite workshops.
        </FormMessage>
      )}
      {error && <FormMessage kind="error">{error}</FormMessage>}
      {user && isLoadingWorkshops && <p className="text-sm text-subtle dark:text-subtle">Loading workshops…</p>}
      {user && !isLoadingWorkshops && !hasSelectedEvent && <p className="rounded-2xl border border-dashed border-line bg-surface px-6 py-10 text-center text-body dark:border-line dark:bg-surface dark:text-body">Select an event to view its favourite workshops.</p>}
      {user && !isLoadingWorkshops && hasSelectedEvent && favouriteWorkshops.length === 0 && <p className="rounded-2xl border border-dashed border-line bg-surface px-6 py-10 text-center text-body dark:border-line dark:bg-surface dark:text-body">You haven’t saved any workshops for this event yet.</p>}

      {user && favouriteWorkshops.length > 0 && (
        <ul className="space-y-3">
          {favouriteWorkshops.map((workshop) => (
            <li key={workshop.id} className="flex flex-col gap-4 rounded-2xl border border-brand bg-surface/85 p-4 ring-1 ring-brand/40 sm:flex-row sm:items-center sm:justify-between sm:p-5 dark:bg-surface/85">
              <div className="min-w-0">
                <h2 className="wrap-break-word text-lg font-extrabold text-ink dark:text-ink">{workshop.name}</h2>
                <p className="mt-1 text-sm text-body dark:text-body">
                  {formatDate(new Date(workshop.date))} · {formatTime(workshop.startTime)}–{formatTime(workshop.endTime)} · {workshop.location}
                </p>
                {workshop.instructor && <p className="mt-1 text-sm text-subtle dark:text-subtle">Led by {workshop.instructor}</p>}
              </div>
              <button
                type="button"
                aria-label={`Remove ${workshop.name} from favourites`}
                disabled={removingId === workshop.id}
                onClick={() => void removeFavourite(workshop.id)}
                className="shrink-0 self-start rounded-xl border border-control-line px-4 py-2 text-sm font-extrabold text-rose-500 transition hover:bg-surface-hover disabled:cursor-wait disabled:opacity-60 sm:self-auto dark:border-control-line dark:hover:bg-surface-hover"
              >
                {removingId === workshop.id ? "Removing…" : "♥ Saved"}
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

export default FavouritesPage;
