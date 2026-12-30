import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import type { Event, EventWorkshop } from "@/lib/types";
import { dateToInputValue, formatDate } from "@/lib/helpers";

type ApiWorkshop = EventWorkshop & { id: string; eventId: string };
type WorkshopForm = {
  day: string;
  name: string;
  prop: string;
  instructor: string;
  date: string;
  startTime: string;
  endTime: string;
  level: string;
  location: string;
  description: string;
  cancelled: boolean;
  cancelledNotes: string;
};

const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3000").replace(/\/+$/, "");

const emptyForm = (date = ""): WorkshopForm => ({
  day: "",
  name: "",
  prop: "",
  instructor: "",
  date,
  startTime: "",
  endTime: "",
  level: "",
  location: "",
  description: "",
  cancelled: false,
  cancelledNotes: "",
});

const AdminWorkshopsPage = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [eventId, setEventId] = useState("");
  const [workshops, setWorkshops] = useState<ApiWorkshop[]>([]);
  const [editingId, setEditingId] = useState("");
  const [form, setForm] = useState<WorkshopForm>(emptyForm());
  const [isLoadingEvents, setIsLoadingEvents] = useState(true);
  const [isLoadingWorkshops, setIsLoadingWorkshops] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let isMounted = true;
    fetch(`${apiBaseUrl}/api/events`)
      .then(async (response) => {
        if (!response.ok) throw new Error(await readError(response));
        return response.json() as Promise<Event[]>;
      })
      .then((results) => {
        if (!isMounted) return;
        const loadedEvents = results.map(parseEvent);
        setEvents(loadedEvents);
        setEventId(loadedEvents.find((event) => event._id)?._id ?? "");
        if (loadedEvents.length === 0) setError("Create an event first, then add its workshops here.");
      })
      .catch((loadError: unknown) => {
        if (isMounted) setError(loadError instanceof Error ? loadError.message : "Could not load events from the API.");
      })
      .finally(() => {
        if (isMounted) setIsLoadingEvents(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (!eventId) {
      setWorkshops([]);
      setIsLoadingWorkshops(false);
      setForm(emptyForm());
      return;
    }

    let isMounted = true;
    setIsLoadingWorkshops(true);
    setError("");
    fetch(`${apiBaseUrl}/api/events/${eventId}/workshops`)
      .then(async (response) => {
        if (!response.ok) throw new Error(await readError(response));
        return response.json() as Promise<ApiWorkshop[]>;
      })
      .then((results) => {
        if (isMounted) setWorkshops(results.map(parseWorkshop));
      })
      .catch((loadError: unknown) => {
        if (isMounted) setError(loadError instanceof Error ? loadError.message : "Could not load workshops from the API.");
      })
      .finally(() => {
        if (isMounted) setIsLoadingWorkshops(false);
      });

    return () => {
      isMounted = false;
    };
  }, [eventId]);

  const change = (field: Exclude<keyof WorkshopForm, "cancelled">) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
  };

  const startNew = () => {
    setEditingId("");
    setForm(emptyForm(dateToInputValue(selectedEvent?.dates.start ?? null)));
    setError("");
    setNotice("");
  };

  const editWorkshop = (workshop: ApiWorkshop) => {
    setEditingId(workshop.id);
    setForm({
      day: workshop.day ?? "",
      name: workshop.name,
      prop: workshop.prop,
      instructor: workshop.instructor,
      date: dateToInputValue(workshop.date),
      startTime: toTimeInput(workshop.startTime),
      endTime: toTimeInput(workshop.endTime),
      level: workshop.level,
      location: workshop.location,
      description: workshop.description,
      cancelled: workshop.cancelled ?? false,
      cancelledNotes: workshop.cancelledNotes ?? "",
    });
    setError("");
    setNotice("");
  };

  const submit = async (submitEvent: FormEvent<HTMLFormElement>) => {
    submitEvent.preventDefault();
    if (!eventId) return;
    setIsSaving(true);
    setError("");
    setNotice("");

    const startTime = atTime(form.date, form.startTime);
    const endTime = atTime(form.date, form.endTime);
    if (endTime <= startTime) endTime.setUTCDate(endTime.getUTCDate() + 1);
    const payload: EventWorkshop = {
      day: form.day.trim() || undefined,
      name: form.name.trim(),
      prop: form.prop.trim(),
      instructor: form.instructor.trim(),
      date: atTime(form.date, "00:00"),
      startTime,
      endTime,
      level: form.level.trim(),
      location: form.location.trim(),
      description: form.description.trim(),
      cancelled: form.cancelled,
      cancelledNotes: form.cancelledNotes.trim() || undefined,
    };

    try {
      const response = await fetch(`${apiBaseUrl}/api/events/${eventId}/workshops${editingId ? `/${editingId}` : ""}`, {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error(await readError(response));

      const savedWorkshop = parseWorkshop((await response.json()) as ApiWorkshop);
      setWorkshops((current) => {
        const index = current.findIndex((workshop) => workshop.id === savedWorkshop.id);
        if (index < 0) return [...current, savedWorkshop].sort(compareWorkshops);
        return current.map((workshop) => (workshop.id === savedWorkshop.id ? savedWorkshop : workshop)).sort(compareWorkshops);
      });
      setEditingId(savedWorkshop.id);

      setForm({
        day: savedWorkshop.day ?? "",
        name: savedWorkshop.name,
        prop: savedWorkshop.prop,
        instructor: savedWorkshop.instructor,
        date: dateToInputValue(savedWorkshop.date),
        startTime: toTimeInput(savedWorkshop.startTime),
        endTime: toTimeInput(savedWorkshop.endTime),
        level: savedWorkshop.level,
        location: savedWorkshop.location,
        description: savedWorkshop.description,
        cancelled: savedWorkshop.cancelled ?? false,
        cancelledNotes: savedWorkshop.cancelledNotes ?? "",
      });

      setNotice(editingId ? "Workshop updated." : "Workshop created.");
    } catch (saveError: unknown) {
      setError(saveError instanceof Error ? saveError.message : "Could not save this workshop.");
    } finally {
      setIsSaving(false);
    }
  };

  const selectedEvent = events.find((event) => event._id === eventId);

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-8 sm:py-14" aria-labelledby="workshop-admin-title">
      <header className="mb-8">
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#d96800] dark:text-[#ff9d2f]">Workshop management</p>

        <h1 id="workshop-admin-title" className="mt-2 text-4xl font-black tracking-tight text-[#14213d] dark:text-[#f5f5f5]">
          Workshop admin
        </h1>

        <p className="mt-3 max-w-2xl leading-7 text-[#4f5d75] dark:text-[#bdbdbd]">Select an event to add a workshop or update one of its existing entries.</p>
      </header>

      <div className="mb-6 flex flex-wrap items-end gap-3">
        <label className="min-w-64 flex-1 text-sm font-extrabold text-[#14213d] dark:text-[#f5f5f5]">
          Event
          <select
            value={eventId}
            disabled={isLoadingEvents || events.length === 0}
            onChange={(event) => {
              setEventId(event.target.value);
              setEditingId("");
              setNotice("");
            }}
            className={inputClass}
          >
            {events.map((event) => (
              <option key={event._id} value={event._id}>
                {event.name}
              </option>
            ))}
          </select>
        </label>

        <button type="button" onClick={startNew} disabled={!eventId} className={secondaryButtonClass}>
          ＋ New workshop
        </button>
      </div>

      {selectedEvent && (
        <p className="mb-5 text-sm text-[#64748b] dark:text-[#a3a3a3]">
          Editing entries for <strong>{selectedEvent.name}</strong>.
        </p>
      )}

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(16rem,0.8fr)_minmax(0,1.2fr)]">
        <section className="rounded-2xl border border-[#d8deeb] bg-white/85 p-5 dark:border-[#353535] dark:bg-[#1a1a1a]/85" aria-labelledby="workshop-list-title">
          <h2 id="workshop-list-title" className="text-xl font-extrabold text-[#14213d] dark:text-[#f5f5f5]">
            Workshop entries
          </h2>

          {isLoadingWorkshops && <p className="mt-4 text-sm text-[#64748b] dark:text-[#a3a3a3]">Loading workshops…</p>}

          {!isLoadingWorkshops && workshops.length === 0 && <p className="mt-4 text-sm text-[#64748b] dark:text-[#a3a3a3]">No workshops for this event yet.</p>}

          <ul className="mt-4 space-y-2">
            {workshops.map((workshop) => (
              <li key={workshop.id}>
                <button
                  type="button"
                  onClick={() => editWorkshop(workshop)}
                  aria-pressed={editingId === workshop.id}
                  className={`w-full rounded-xl border px-3 py-3 text-left transition ${editingId === workshop.id ? "border-[#d96800] bg-[#fff0df]/70 dark:border-[#ff9d2f] dark:bg-[#2a211a]/70" : "border-[#d8deeb] hover:bg-[#f8fafc] dark:border-[#353535] dark:hover:bg-[#242424]"}`}
                >
                  <span className="block font-extrabold text-[#14213d] dark:text-[#f5f5f5]">{workshop.name}</span>

                  <span className="mt-1 block text-xs text-[#64748b] dark:text-[#a3a3a3]">
                    {formatDate(workshop.date)} · {toTimeInput(workshop.startTime)}–{toTimeInput(workshop.endTime)}
                  </span>

                  {workshop.cancelled && <span className="mt-1 inline-block text-xs font-bold text-red-700 dark:text-red-400">Cancelled</span>}
                </button>
              </li>
            ))}
          </ul>
        </section>

        <form onSubmit={submit} className="space-y-5 rounded-2xl border border-[#d8deeb] bg-white/85 p-5 sm:p-7 dark:border-[#353535] dark:bg-[#1a1a1a]/85">
          <div>
            <h2 className="text-xl font-extrabold text-[#14213d] dark:text-[#f5f5f5]">{editingId ? "Update workshop" : "Add workshop"}</h2>
            {editingId && <p className="mt-1 break-all text-xs text-[#64748b] dark:text-[#a3a3a3]">Workshop ID: {editingId}</p>}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className={labelClass}>
              Workshop name <span className="text-red-600">*</span>
              <input required value={form.name} onChange={change("name")} className={inputClass} />
            </label>

            <label className={labelClass}>
              Prop / category
              <input required value={form.prop} onChange={change("prop")} className={inputClass} />
            </label>

            <label className={labelClass}>
              Instructor
              <input value={form.instructor} onChange={change("instructor")} className={inputClass} />
            </label>

            <label className={labelClass}>
              Day label (optional)
              <input value={form.day} onChange={change("day")} className={inputClass} />
            </label>

            <label className={labelClass}>
              Date <span className="text-red-600">*</span>
              <input required type="date" value={form.date} onChange={change("date")} className={inputClass} />
            </label>

            <label className={labelClass}>
              Level <span className="text-red-600">*</span>
              <select required value={form.level} onChange={change("level")} className={inputClass}>
                <option value="">Select a level</option>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </label>

            <label className={labelClass}>
              Starts <span className="text-red-600">*</span>
              <input required type="time" value={form.startTime} onChange={change("startTime")} className={inputClass} />
            </label>

            <label className={labelClass}>
              Ends <span className="text-red-600">*</span>
              <input required type="time" value={form.endTime} onChange={change("endTime")} className={inputClass} />
            </label>

            <label className={`${labelClass} sm:col-span-2`}>
              Location
              <input required value={form.location} onChange={change("location")} className={inputClass} />
            </label>

            <label className={`${labelClass} sm:col-span-2`}>
              Description
              <textarea rows={4} value={form.description} onChange={change("description")} className={inputClass} />
            </label>

            <label className="flex items-center gap-3 text-sm font-bold text-[#14213d] dark:text-[#f5f5f5] sm:col-span-2">
              <input type="checkbox" checked={form.cancelled} onChange={(event) => setForm((current) => ({ ...current, cancelled: event.target.checked }))} className="h-4 w-4 accent-[#d96800]" />
              Cancelled
            </label>

            {form.cancelled && (
              <label className={`${labelClass} sm:col-span-2`}>
                Cancellation notes
                <textarea rows={2} value={form.cancelledNotes} onChange={change("cancelledNotes")} className={inputClass} />
              </label>
            )}
          </div>

          {error && (
            <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300">
              {error}
            </p>
          )}

          {notice && (
            <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300">
              {notice}
            </p>
          )}

          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              disabled={!eventId || isSaving || isLoadingWorkshops}
              className="rounded-xl bg-[#d96800] px-5 py-3 text-sm font-extrabold text-white transition hover:bg-[#b45309] disabled:cursor-wait disabled:opacity-60 dark:bg-[#ff9d2f] dark:text-[#17120d] dark:hover:bg-[#ffb45e]"
            >
              {isSaving ? "Saving…" : editingId ? "Update workshop" : "Create workshop"}
            </button>
            <button type="button" onClick={startNew} className={secondaryButtonClass}>
              Clear form
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

const labelClass = "text-sm font-bold text-[#14213d] dark:text-[#f5f5f5]";

const inputClass =
  "mt-2 block w-full rounded-xl border border-[#cbd5e1] bg-white px-3 py-2.5 text-sm font-medium text-[#14213d] outline-none focus:border-[#d96800] focus:ring-2 focus:ring-[#d96800]/20 dark:border-[#454545] dark:bg-[#111] dark:text-[#f5f5f5]";
const secondaryButtonClass = "rounded-xl border border-[#cbd5e1] px-4 py-2.5 text-sm font-extrabold text-[#14213d] transition hover:bg-[#eef2ff] disabled:opacity-50 dark:border-[#454545] dark:text-[#f5f5f5] dark:hover:bg-[#242424]";

function parseEvent(event: Event): Event {
  return {
    ...event,
    dates: {
      start: parseDate(event.dates?.start),
      finish: parseDate(event.dates?.finish),
    },
  };
}

function parseWorkshop(workshop: ApiWorkshop): ApiWorkshop {
  return {
    ...workshop,
    date: parseDate(workshop.date) ?? new Date(NaN),
    startTime: parseDate(workshop.startTime) ?? new Date(NaN),
    endTime: parseDate(workshop.endTime) ?? new Date(NaN),
  };
}

function parseDate(value: Date | string | null | undefined): Date | null {
  if (!value) return null;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

function atTime(date: string, time: string) {
  return new Date(`${date}T${time}:00.000Z`);
}

function toTimeInput(date: Date) {
  return `${String(date.getUTCHours()).padStart(2, "0")}:${String(date.getUTCMinutes()).padStart(2, "0")}`;
}

function compareWorkshops(left: ApiWorkshop, right: ApiWorkshop) {
  return left.date.getTime() - right.date.getTime() || left.startTime.getTime() - right.startTime.getTime() || left.name.localeCompare(right.name);
}

async function readError(response: Response) {
  try {
    const body = (await response.json()) as { error?: string };
    return body.error ?? `Request failed (${response.status}).`;
  } catch {
    return `Request failed (${response.status}).`;
  }
}

export default AdminWorkshopsPage;
