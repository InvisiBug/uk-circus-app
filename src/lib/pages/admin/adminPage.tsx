import { useEffect, useState, type FormEvent } from "react";
import type { Event, EventVendor } from "@/lib/types";
import { dateFromInput, dateToInputValue } from "@/lib/helpers";

const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3000").replace(/\/+$/, "");

const emptyEvent = (): Event => ({
  name: "",
  description: "",
  dates: { start: null, finish: null },
  vendors: [],
});

const EventPage = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [selected_Id, setSelected_Id] = useState("");
  const [form, setForm] = useState<Event>(emptyEvent);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let isMounted = true;
    fetch(`${apiBaseUrl}/api/events`)
      .then(async (response) => {
        if (!response.ok) throw new Error(await readError(response));
        return response.json() as Promise<unknown>;
      })
      .then((loadedEvents) => {
        if (isMounted) setEvents((loadedEvents as Event[]).map(parseEvent));
      })
      .catch((loadError: unknown) => {
        if (isMounted) setError(loadError instanceof Error ? loadError.message : "Could not load events from the API.");
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const chooseEvent = (_id: string) => {
    setSelected_Id(_id);
    const selected = events.find((event) => event._id === _id);
    setForm(selected ? { ...selected, dates: { ...selected.dates }, vendors: selected.vendors?.map((vendor) => ({ ...vendor })) ?? [] } : emptyEvent());
    setError("");
    setNotice("");
  };

  const updateVendor = (index: number, updates: Partial<EventVendor>) => {
    setForm((current) => ({
      ...current,
      vendors: (current.vendors ?? []).map((vendor, vendorIndex) => (vendorIndex === index ? { ...vendor, ...updates } : vendor)),
    }));
  };

  const submit = async (submitEvent: FormEvent<HTMLFormElement>) => {
    submitEvent.preventDefault();
    setIsSaving(true);
    setError("");
    setNotice("");

    const payload: Event = {
      ...form,
      name: form.name.trim(),
      description: form.description.trim(),
      dates: { start: form.dates.start, finish: form.dates.finish },
      vendors: (form.vendors ?? [])
        .filter((vendor) => vendor.name.trim())
        .map((vendor) => ({
          ...vendor,
          name: vendor.name.trim(),
          description: vendor.description?.trim() || undefined,
          offerings: vendor.offerings?.map((offering) => offering.trim()).filter(Boolean),
        })),
    };

    const isUpdate = Boolean(form._id);

    try {
      const response = await fetch(isUpdate ? `${apiBaseUrl}/api/events/${form._id}` : `${apiBaseUrl}/api/events`, {
        method: isUpdate ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error(await readError(response));

      const savedEvent = parseEvent((await response.json()) as Event);

      setForm(savedEvent);

      setSelected_Id(savedEvent._id ?? "");

      setEvents((current) => {
        const existingIndex = current.findIndex((event) => event._id === savedEvent._id || event.name === savedEvent.name);
        if (existingIndex < 0) return [...current, savedEvent].sort((a, b) => a.name.localeCompare(b.name));
        return current.map((event, index) => (index === existingIndex ? savedEvent : event));
      });

      setNotice(isUpdate ? "Event updated." : response.status === 201 ? "Event created." : "Matching event updated.");
    } catch (saveError: unknown) {
      setError(saveError instanceof Error ? saveError.message : "Could not save this event.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-8 sm:py-14" aria-labelledby="admin-title">
      <header className="mb-8">
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#d96800] dark:text-[#ff9d2f]">Event management</p>
        <h1 id="admin-title" className="mt-2 text-4xl font-black tracking-tight text-[#14213d] dark:text-[#f5f5f5]">
          Admin
        </h1>
        <p className="mt-3 max-w-2xl leading-7 text-[#4f5d75] dark:text-[#bdbdbd]">Add an event or select an existing event to update it. Changes are sent to the events API.</p>
      </header>

      <div className="mb-6 max-w-xl">
        <label htmlFor="event-choice" className="mb-2 block text-sm font-extrabold text-[#14213d] dark:text-[#f5f5f5]">
          Event to edit
        </label>

        <select
          id="event-choice"
          value={selected_Id}
          disabled={isLoading}
          onChange={(changeEvent) => chooseEvent(changeEvent.target.value)}
          className="w-full rounded-xl border border-[#cbd5e1] bg-white px-4 py-3 text-sm font-semibold text-[#14213d] outline-none focus:border-[#d96800] focus:ring-2 focus:ring-[#d96800]/20 disabled:opacity-60 dark:border-[#454545] dark:bg-[#1a1a1a] dark:text-[#f5f5f5]"
        >
          <option value="">＋ Add a new event</option>

          {events.map((event) => (
            <option key={event._id ?? event.name} value={event._id ?? ""}>
              {event.name}
            </option>
          ))}
        </select>

        {isLoading && <p className="mt-2 text-sm text-[#4f5d75] dark:text-[#bdbdbd]">Loading events…</p>}
      </div>

      <form onSubmit={submit} className="space-y-6">
        <section className="rounded-2xl border border-[#d8deeb] bg-white/85 p-5 sm:p-7 dark:border-[#353535] dark:bg-[#1a1a1a]/85" aria-labelledby="event-details-title">
          <h2 id="event-details-title" className="text-xl font-extrabold text-[#14213d] dark:text-[#f5f5f5]">
            Event details
          </h2>

          {form._id && <p className="mt-2 break-all text-xs text-[#64748b] dark:text-[#a3a3a3]">Mongo _ID: {form._id}</p>}

          <div className="mt-5 gr_id gap-5 sm:gr_id-cols-2">
            <label className="text-sm font-bold text-[#14213d] dark:text-[#f5f5f5]">
              Event name <span className="text-red-600">*</span>
              <input required value={form.name} onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))} className={inputClass} />
            </label>

            <label className="text-sm font-bold text-[#14213d] dark:text-[#f5f5f5]">
              Starts
              <input type="date" value={dateToInputValue(form.dates.start)} onChange={(event) => setForm((current) => ({ ...current, dates: { ...current.dates, start: dateFromInput(event.target.value) } }))} className={inputClass} />
            </label>

            <label className="text-sm font-bold text-[#14213d] dark:text-[#f5f5f5]">
              Finishes
              <input type="date" value={dateToInputValue(form.dates.finish)} onChange={(event) => setForm((current) => ({ ...current, dates: { ...current.dates, finish: dateFromInput(event.target.value) } }))} className={inputClass} />
            </label>

            <label className="text-sm font-bold text-[#14213d] dark:text-[#f5f5f5] sm:col-span-2">
              Description
              <textarea rows={4} value={form.description} onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))} className={inputClass} />
            </label>
          </div>
        </section>

        <section className="rounded-2xl border border-[#d8deeb] bg-white/85 p-5 sm:p-7 dark:border-[#353535] dark:bg-[#1a1a1a]/85" aria-labelledby="vendors-title">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 id="vendors-title" className="text-xl font-extrabold text-[#14213d] dark:text-[#f5f5f5]">
                Vendors
              </h2>

              <p className="mt-1 text-sm text-[#4f5d75] dark:text-[#bdbdbd]">Optional event vendors and their offerings.</p>
            </div>

            <button type="button" onClick={() => setForm((current) => ({ ...current, vendors: [...(current.vendors ?? []), { name: "", availableOnSite: true, offerings: [] }] }))} className={secondaryButtonClass}>
              Add vendor
            </button>
          </div>

          <div className="mt-5 space-y-4">
            {(form.vendors ?? []).map((vendor, index) => (
              <fieldset key={`${"vendor"}-${index}`} className="rounded-xl border border-[#d8deeb] p-4 dark:border-[#353535]">
                <legend className="px-2 text-sm font-extrabold text-[#14213d] dark:text-[#f5f5f5]">Vendor {index + 1}</legend>
                <div className="gr_id gap-4 sm:gr_id-cols-2">
                  <label className="text-sm font-bold text-[#14213d] dark:text-[#f5f5f5]">
                    Name
                    <input value={vendor.name} onChange={(event) => updateVendor(index, { name: event.target.value })} className={inputClass} />
                  </label>

                  <label className="text-sm font-bold text-[#14213d] dark:text-[#f5f5f5]">
                    Vendor _ID (optional)
                    <input value={""} onChange={(event) => updateVendor(index, { id: undefined })} className={inputClass} />
                  </label>

                  <label className="text-sm font-bold text-[#14213d] dark:text-[#f5f5f5]">
                    Vendor number (optional)
                    <input type="number" min="0" value={vendor.number ?? ""} onChange={(event) => updateVendor(index, { number: event.target.value === "" ? undefined : Number(event.target.value) })} className={inputClass} />
                  </label>

                  <label className="text-sm font-bold text-[#14213d] dark:text-[#f5f5f5]">
                    Offerings (comma-separated)
                    <input
                      value={(vendor.offerings ?? []).join(", ")}
                      onChange={(event) =>
                        updateVendor(index, {
                          offerings: event.target.value
                            .split(",")
                            .map((offering) => offering.trim())
                            .filter(Boolean),
                        })
                      }
                      className={inputClass}
                    />
                  </label>

                  <label className="text-sm font-bold text-[#14213d] dark:text-[#f5f5f5] sm:col-span-2">
                    Description
                    <textarea rows={2} value={vendor.description ?? ""} onChange={(event) => updateVendor(index, { description: event.target.value || undefined })} className={inputClass} />
                  </label>

                  <label className="flex items-center gap-3 text-sm font-bold text-[#14213d] dark:text-[#f5f5f5] sm:col-span-2">
                    <input type="checkbox" checked={vendor.availableOnSite} onChange={(event) => updateVendor(index, { availableOnSite: event.target.checked })} className="h-4 w-4 accent-[#d96800]" />
                    Available on site
                  </label>
                </div>

                <button
                  type="button"
                  onClick={() => setForm((current) => ({ ...current, vendors: (current.vendors ?? []).filter((_, vendorIndex) => vendorIndex !== index) }))}
                  className="mt-4 text-sm font-bold text-red-700 underline decoration-red-300 underline-offset-4 hover:text-red-900 dark:text-red-400"
                >
                  Remove vendor
                </button>
              </fieldset>
            ))}
            {(form.vendors ?? []).length === 0 && <p className="rounded-xl bg-[#f8fafc] p-4 text-sm text-[#64748b] dark:bg-[#242424] dark:text-[#bdbdbd]">No vendors added.</p>}
          </div>
        </section>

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
            disabled={isSaving || isLoading}
            className="rounded-xl bg-[#d96800] px-5 py-3 text-sm font-extrabold text-white transition hover:bg-[#b45309] disabled:cursor-wait disabled:opacity-60 dark:bg-[#ff9d2f] dark:text-[#17120d] dark:hover:bg-[#ffb45e]"
          >
            {isSaving ? "Saving…" : form._id ? "Update event" : "Create event"}
          </button>
          <button type="button" onClick={() => chooseEvent("")} className={secondaryButtonClass}>
            Clear form
          </button>
        </div>
      </form>
    </section>
  );
};

const inputClass =
  "mt-2 block w-full rounded-xl border border-[#cbd5e1] bg-white px-3 py-2.5 text-sm font-medium text-[#14213d] outline-none focus:border-[#d96800] focus:ring-2 focus:ring-[#d96800]/20 dark:border-[#454545] dark:bg-[#111] dark:text-[#f5f5f5]";
const secondaryButtonClass = "rounded-xl border border-[#cbd5e1] px-4 py-2.5 text-sm font-extrabold text-[#14213d] transition hover:bg-[#eef2ff] dark:border-[#454545] dark:text-[#f5f5f5] dark:hover:bg-[#242424]";

async function readError(response: Response) {
  try {
    const body = (await response.json()) as { error?: string };
    return body.error ?? `Request failed (${response.status}).`;
  } catch {
    return `Request failed (${response.status}).`;
  }
}

function parseEvent(event: Event): Event {
  const dateValue = (value: Date | string | null | undefined) => {
    if (!value) return null;
    const date = value instanceof Date ? value : new Date(value);
    return Number.isNaN(date.getTime()) ? null : date;
  };

  return {
    ...event,
    dates: {
      start: dateValue(event.dates?.start),
      finish: dateValue(event.dates?.finish),
    },
  };
}

export default EventPage;
