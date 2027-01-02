import { useState } from "react";
import { Link } from "react-router-dom";
import { FavouriteWorkshopCard, FormMessage } from "@/lib/components";
import { useAppContext, useWorkshopContext } from "@/lib/context";
import { dateKey, formatDate } from "@/lib/helpers";

const roomColourClasses = [
  "border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300",
  "border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300",
  "border-lime-500/40 bg-lime-500/10 text-lime-700 dark:text-lime-300",
  "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  "border-cyan-500/40 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300",
  "border-sky-500/40 bg-sky-500/10 text-sky-700 dark:text-sky-300",
  "border-indigo-500/40 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300",
  "border-violet-500/40 bg-violet-500/10 text-violet-700 dark:text-violet-300",
  "border-fuchsia-500/40 bg-fuchsia-500/10 text-fuchsia-700 dark:text-fuchsia-300",
  "border-pink-500/40 bg-pink-500/10 text-pink-700 dark:text-pink-300",
  "border-orange-500/40 bg-orange-500/10 text-orange-700 dark:text-orange-300",
  "border-teal-500/40 bg-teal-500/10 text-teal-700 dark:text-teal-300",
];

const FavouritesPage = () => {
  const { event, user, setWorkshopFavourite } = useAppContext();
  const { workshops, isLoadingWorkshops } = useWorkshopContext();
  const [error, setError] = useState("");
  const [removingId, setRemovingId] = useState<string | null>(null);

  const selectedEventId = event._id ?? event.id ?? "";

  const favouriteIds = new Set(user?.favouriteWorkshopIds[selectedEventId] ?? []);
  const favouriteWorkshops = workshops.filter((workshop) => favouriteIds.has(workshop.id));

  const hasSelectedEvent = Boolean(selectedEventId);

  const roomNames = [...new Set(workshops.map((workshop) => workshop.location?.trim() || "Room TBA"))].sort((left, right) => left.localeCompare(right));
  const roomColours = new Map(roomNames.map((room, index) => [room, roomColourClasses[index % roomColourClasses.length]]));
  const workshopsByDay = new Map<string, { date: Date; workshops: typeof favouriteWorkshops }>();

  for (const workshop of favouriteWorkshops) {
    const date = new Date(workshop.date);
    const key = dateKey(date);
    const group = workshopsByDay.get(key) ?? { date, workshops: [] };
    group.workshops.push(workshop);
    workshopsByDay.set(key, group);
  }

  const dayGroups = [...workshopsByDay.values()].sort((left, right) => left.date.getTime() - right.date.getTime());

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
          <Link to="/login" className="underline underline-offset-4">
            Log in
          </Link>{" "}
          to save and view your favourite workshops.
        </FormMessage>
      )}
      {error && <FormMessage kind="error">{error}</FormMessage>}
      {user && isLoadingWorkshops && <p className="text-sm text-subtle dark:text-subtle">Loading workshops…</p>}
      {user && !isLoadingWorkshops && !hasSelectedEvent && (
        <p className="rounded-2xl border border-dashed border-line bg-surface px-6 py-10 text-center text-body dark:border-line dark:bg-surface dark:text-body">Select an event to view its favourite workshops.</p>
      )}
      {user && !isLoadingWorkshops && hasSelectedEvent && favouriteWorkshops.length === 0 && (
        <p className="rounded-2xl border border-dashed border-line bg-surface px-6 py-10 text-center text-body dark:border-line dark:bg-surface dark:text-body">You haven’t saved any workshops for this event yet.</p>
      )}

      {user && dayGroups.length > 0 && (
        <div className="space-y-8">
          {dayGroups.map(({ date, workshops: dayWorkshops }) => (
            <section key={dateKey(date)} aria-labelledby={`favourites-day-${dateKey(date)}`}>
              <h2 id={`favourites-day-${dateKey(date)}`} className="mb-3 text-xl font-extrabold text-ink dark:text-ink">
                {formatDate(date)}
              </h2>
              <ul className="space-y-3">
                {dayWorkshops
                  .sort((left, right) => left.startTime.localeCompare(right.startTime) || left.name.localeCompare(right.name))
                  .map((workshop) => (
                    <FavouriteWorkshopCard
                      key={workshop.id}
                      workshop={workshop}
                      roomColourClass={roomColours.get(workshop.location?.trim() || "Room TBA") ?? roomColourClasses[0]}
                      isRemoving={removingId === workshop.id}
                      onRemove={() => void removeFavourite(workshop.id)}
                    />
                  ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </section>
  );
};

export default FavouritesPage;
