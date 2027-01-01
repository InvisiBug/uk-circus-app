import { useEffect, useState, type SubmitEvent } from "react";
import { useParams } from "react-router-dom";
import { eventsApi, workshopsApi } from "@/lib/api";
import { FormButton, FormInput, FormLabel, FormMessage, FormSelect, FormTextarea } from "@/lib/components";
import { useAppContext } from "@/lib/context";
import { dateToInputValue } from "@/lib/helpers";
import type { Event, EventWorkshop } from "@/lib/types";

type WorkshopForm = {
  name: string;
  prop: string;
  instructor: string;
  date: string;
  startTime: string;
  endTime: string;
  level: string;
  location: string;
  description: string;
};

const emptyForm: WorkshopForm = {
  name: "",
  prop: "",
  instructor: "",
  date: "",
  startTime: "",
  endTime: "",
  level: "",
  location: "",
  description: "",
};

const AddWorkshopPage = () => {
  const { eventId } = useParams<{ eventId: string }>();
  const { events, isLoadingEvents, setEvent: setSelectedEvent } = useAppContext();
  const [eventData, setEventData] = useState<Event | null>(null);
  const [form, setForm] = useState<WorkshopForm>(emptyForm);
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

  const updateField = (field: keyof WorkshopForm, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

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
      setForm({ ...emptyForm, date: dateToInputValue(eventData.dates.start) });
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
        <h1 id="add-workshop-title" className="mt-2 text-4xl font-black tracking-tight text-ink dark:text-ink">Add a workshop</h1>
        {eventData && <p className="mt-3 leading-7 text-body dark:text-body">Add a workshop to <strong className="text-ink dark:text-ink">{eventData.name}</strong>.</p>}
      </header>

      {isLoadingEvent ? (
        <p className="text-sm text-subtle dark:text-subtle">Loading event…</p>
      ) : error && !eventData ? (
        <FormMessage kind="error">{error}</FormMessage>
      ) : (
        <form onSubmit={submit} className="space-y-5 rounded-2xl border border-line bg-surface/85 p-5 sm:p-7 dark:border-line dark:bg-surface/85">
          <div className="grid gap-4 sm:grid-cols-2">
            <FormLabel>
              Workshop name <span className="text-danger">*</span>
              <FormInput required maxLength={120} value={form.name} onChange={(changeEvent) => updateField("name", changeEvent.target.value)} />
            </FormLabel>
            <FormLabel>
              Prop / category <span className="text-danger">*</span>
              <FormInput required maxLength={80} value={form.prop} onChange={(changeEvent) => updateField("prop", changeEvent.target.value)} />
            </FormLabel>
            <FormLabel>
              Instructor
              <FormInput maxLength={120} value={form.instructor} onChange={(changeEvent) => updateField("instructor", changeEvent.target.value)} />
            </FormLabel>
            <FormLabel>
              Date <span className="text-danger">*</span>
              <FormInput required type="date" value={form.date} onChange={(changeEvent) => updateField("date", changeEvent.target.value)} />
            </FormLabel>
            <FormLabel>
              Starts <span className="text-danger">*</span>
              <FormInput required type="time" value={form.startTime} onChange={(changeEvent) => updateField("startTime", changeEvent.target.value)} />
            </FormLabel>
            <FormLabel>
              Ends <span className="text-danger">*</span>
              <FormInput required type="time" value={form.endTime} onChange={(changeEvent) => updateField("endTime", changeEvent.target.value)} />
            </FormLabel>
            <FormLabel>
              Level <span className="text-danger">*</span>
              <FormSelect required value={form.level} onChange={(changeEvent) => updateField("level", changeEvent.target.value)}>
                <option value="">Select a level</option>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </FormSelect>
            </FormLabel>
            <FormLabel>
              Location <span className="text-danger">*</span>
              <FormInput required maxLength={120} value={form.location} onChange={(changeEvent) => updateField("location", changeEvent.target.value)} />
            </FormLabel>
            <FormLabel className="sm:col-span-2">
              Description
              <FormTextarea rows={4} maxLength={2000} value={form.description} onChange={(changeEvent) => updateField("description", changeEvent.target.value)} />
            </FormLabel>
          </div>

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
