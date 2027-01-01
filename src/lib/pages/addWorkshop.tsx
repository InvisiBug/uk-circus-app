import { useEffect, useState, type SubmitEvent } from "react";
import { useParams } from "react-router-dom";
import { eventsApi, workshopsApi } from "@/lib/api";
import { FormButton, FormMessage, WorkshopForm, type WorkshopFormValues } from "@/lib/components";
import { useAppContext } from "@/lib/context";
import { dateToInputValue } from "@/lib/helpers";
import type { Event, EventWorkshop } from "@/lib/types";

const emptyWorkshopForm: WorkshopFormValues = {
  day: "",
  name: "",
  prop: "",
  instructor: "",
  date: "",
  startTime: "",
  endTime: "",
  level: "",
  location: "",
  description: "",
  cancelled: false,
  cancelledNotes: "",
};

const AddWorkshopPage = () => {
  const { eventId } = useParams<{ eventId: string }>();
  const { events, isLoadingEvents, setEvent: setSelectedEvent } = useAppContext();
  const [eventData, setEventData] = useState<Event | null>(null);
  const [form, setForm] = useState<WorkshopFormValues>(emptyWorkshopForm);
  const [isLoadingEvent, setIsLoadingEvent] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (!eventId || isLoadingEvents) return;
    if (events.some((option) => option._id === eventId)) setSelectedEvent(eventId);
  }, [eventId, events, isLoadingEvents, setSelectedEvent]);

  useEffect(() => {
    let isCurrent = true;
    if (!eventId) {
      setError("This link is missing an event ID.");
      setIsLoadingEvent(false);
      return () => {
        isCurrent = false;
      };
    }

    setIsLoadingEvent(true);
    setError("");
    eventsApi
      .getEvent(eventId)
      .then((loadedEvent) => {
        if (!isCurrent) return;
        const parseDate = (value: Date | string | null) => {
          if (!value) return null;
          const date = value instanceof Date ? value : new Date(value);
          return Number.isNaN(date.getTime()) ? null : date;
        };
        const normalizedEvent = {
          ...loadedEvent,
          dates: { start: parseDate(loadedEvent.dates.start), finish: parseDate(loadedEvent.dates.finish) },
        };
        setEventData(normalizedEvent);
        setForm((current) => ({ ...current, date: current.date || dateToInputValue(normalizedEvent.dates.start) }));
      })
      .catch((loadError: unknown) => {
        if (isCurrent) setError(loadError instanceof Error ? loadError.message : "Could not load this event.");
      })
      .finally(() => {
        if (isCurrent) setIsLoadingEvent(false);
      });

    return () => {
      isCurrent = false;
    };
  }, [eventId]);

  const submit = async (submitEvent: SubmitEvent<HTMLFormElement>) => {
    submitEvent.preventDefault();
    if (!eventId || !eventData) return;

    setIsSubmitting(true);
    setError("");
    setNotice("");

    const startTime = new Date(`${form.date}T${form.startTime}:00.000Z`);
    const endTime = new Date(`${form.date}T${form.endTime}:00.000Z`);
    if (endTime <= startTime) endTime.setUTCDate(endTime.getUTCDate() + 1);

    const workshop: EventWorkshop = {
      name: form.name.trim(),
      prop: form.prop.trim(),
      instructor: form.instructor.trim(),
      date: new Date(`${form.date}T00:00:00.000Z`),
      startTime,
      endTime,
      level: form.level,
      location: form.location.trim(),
      description: form.description.trim(),
      cancelled: false,
    };

    try {
      await workshopsApi.submitWorkshop(eventId, workshop);
      setForm({ ...emptyWorkshopForm, date: dateToInputValue(eventData.dates.start) });
      setNotice("Thanks! Your workshop has been added to the event.");
    } catch (submitError: unknown) {
      setError(submitError instanceof Error ? submitError.message : "Could not add this workshop.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="mx-auto max-w-3xl px-4 py-10 sm:px-8 sm:py-14" aria-labelledby="add-workshop-title">
      <header className="mb-8">
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand dark:text-brand">Workshop board</p>
        <h1 id="add-workshop-title" className="mt-2 text-4xl font-black tracking-tight text-ink dark:text-ink">
          Add a workshop
        </h1>
        {eventData && (
          <p className="mt-3 leading-7 text-body dark:text-body">
            Add a workshop to <strong className="text-ink dark:text-ink">{eventData.name}</strong>.
          </p>
        )}
      </header>

      {isLoadingEvent ? (
        <p className="text-sm text-subtle dark:text-subtle">Loading event…</p>
      ) : error && !eventData ? (
        <FormMessage kind="error">{error}</FormMessage>
      ) : (
        <form onSubmit={submit} className="space-y-5 rounded-2xl border border-line bg-surface/85 p-5 sm:p-7 dark:border-line dark:bg-surface/85">
          <WorkshopForm value={form} onChange={(field, value) => setForm((current) => ({ ...current, [field]: value }))} />

          {error && <FormMessage kind="error">{error}</FormMessage>}
          {notice && <FormMessage kind="notice">{notice}</FormMessage>}

          <FormButton type="submit" variant="primary" disabled={isSubmitting}>
            {isSubmitting ? "Adding…" : "Add workshop"}
          </FormButton>
        </form>
      )}
    </section>
  );
};

export default AddWorkshopPage;
