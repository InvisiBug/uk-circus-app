import { useState } from "react";
import type { Event, EventVendor } from "@/lib/types";
import { useAppContext } from "@/lib/context";
import { dateFromInput, dateToInputValue } from "@/lib/helpers";
import { FormButton, FormCheckbox, FormInput, FormMessage, FormSection, FormSelect, FormTextarea } from "@/lib/components";
import { emptyEvent, chooseEvent, updateVendor, submit, deleteEvent } from "./helpers";

const EventPage = () => {
  const { events, setEvents, isLoadingEvents } = useAppContext();
  const [selected_Id, setSelected_Id] = useState("");
  const [form, setForm] = useState<Event>(emptyEvent);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [copiedEventLink, setCopiedEventLink] = useState<"select" | "workshop" | null>(null);
  const eventUrlBase = typeof window === "undefined" ? "" : window.location.origin;
  const selectEventUrl = form._id ? `${eventUrlBase}/select-event?eventId=${encodeURIComponent(form._id)}` : "";
  const addWorkshopUrl = form._id ? `${eventUrlBase}/add-workshop/${encodeURIComponent(form._id)}` : "";

  const copyEventLink = async (link: string, kind: "select" | "workshop") => {
    try {
      await navigator.clipboard.writeText(link);
      setCopiedEventLink(kind);
      setNotice("URL copied to clipboard.");
      setError("");
    } catch {
      setError("Could not copy the URL. Select and copy it from the field instead.");
      setNotice("");
    }
  };

  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-8 sm:py-14" aria-labelledby="admin-title">
      {/* //* Heading */}
      <header className="mb-8">
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand dark:text-brand">Event management</p>
        <h1 id="admin-title" className="mt-2 text-4xl font-black tracking-tight text-ink dark:text-ink">
          Add or edit an event
        </h1>
        <p className="mt-3 max-w-2xl leading-7 text-body dark:text-body">Add an event or select an existing event to update it. Changes are sent to the events API.</p>
      </header>
      <div className="mb-6 max-w-xl">
        <label htmlFor="event-choice" className="mb-2 block text-sm font-extrabold text-ink dark:text-ink">
          Event to edit
        </label>

        <FormSelect
          id="event-choice"
          value={selected_Id}
          disabled={isLoadingEvents}
          onChange={(changeEvent) => chooseEvent(changeEvent.target.value, events, setSelected_Id, setForm, setError, setNotice)}
          className="w-full rounded-xl border border-control-line bg-surface px-4 py-3 text-sm font-semibold text-ink outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 disabled:opacity-60 dark:border-control-line dark:bg-surface dark:text-ink"
        >
          <option value="">＋ Add a new event</option>

          {events.map((event) => (
            <option key={event._id ?? event.name} value={event._id ?? ""}>
              {event.name}
            </option>
          ))}
        </FormSelect>

        {isLoadingEvents && <p className="mt-2 text-sm text-body dark:text-body">Loading events…</p>}
      </div>

      {/* //* Event details form */}
      <form onSubmit={(submitEvent) => submit(submitEvent, form, setIsSaving, setError, setNotice, setForm, setSelected_Id, setEvents)} className="space-y-6">
        <FormSection aria-labelledby="event-details-title">
          <h2 id="event-details-title" className="text-xl font-extrabold text-ink dark:text-ink">
            Event details
          </h2>

          {form._id && <p className="mt-2 break-all text-xs text-subtle dark:text-subtle">Mongo _ID: {form._id}</p>}

          <div className="mt-5 gr_id gap-5 sm:gr_id-cols-2">
            <label className="text-sm font-bold text-ink dark:text-ink">
              Event name <span className="text-danger">*</span>
              <FormInput required value={form.name} onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))} />
            </label>

            <label className="text-sm font-bold text-ink dark:text-ink">
              Starts
              <FormInput type="date" value={dateToInputValue(form.dates.start)} onChange={(event) => setForm((current) => ({ ...current, dates: { ...current.dates, start: dateFromInput(event.target.value) } }))} />
            </label>

            <label className="text-sm font-bold text-ink dark:text-ink">
              Finishes
              <FormInput type="date" value={dateToInputValue(form.dates.finish)} onChange={(event) => setForm((current) => ({ ...current, dates: { ...current.dates, finish: dateFromInput(event.target.value) } }))} />
            </label>

            <label className="text-sm font-bold text-ink dark:text-ink sm:col-span-2">
              Description
              <FormTextarea rows={4} value={form.description} onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))} />
            </label>
          </div>
        </FormSection>

        {/* //* Vendors form */}
        <FormSection aria-labelledby="vendors-title">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 id="vendors-title" className="text-xl font-extrabold text-ink dark:text-ink">
                Vendors
              </h2>

              <p className="mt-1 text-sm text-body dark:text-body">Optional event vendors and their offerings.</p>
            </div>

            <FormButton type="button" onClick={() => setForm((current) => ({ ...current, vendors: [...(current.vendors ?? []), { name: "", availableOnSite: true, offerings: [] }] }))}>
              Add vendor
            </FormButton>
          </div>

          <div className="mt-5 space-y-4">
            {(form.vendors ?? []).map((vendor, index) => (
              <fieldset key={`${"vendor"}-${index}`} className="rounded-xl border border-line p-4 dark:border-line">
                <legend className="px-2 text-sm font-extrabold text-ink dark:text-ink">Vendor {index + 1}</legend>
                <div className="gr_id gap-4 sm:gr_id-cols-2">
                  <label className="text-sm font-bold text-ink dark:text-ink">
                    Name
                    <FormInput value={vendor.name} onChange={(event) => updateVendor(index, { name: event.target.value }, setForm)} />
                  </label>

                  <label className="text-sm font-bold text-ink dark:text-ink">
                    Vendor _ID (optional)
                    <FormInput value={""} onChange={(event) => updateVendor(index, { id: undefined }, setForm)} />
                  </label>

                  <label className="text-sm font-bold text-ink dark:text-ink">
                    Vendor number (optional)
                    <FormInput type="number" min="0" value={vendor.number ?? ""} onChange={(event) => updateVendor(index, { number: event.target.value === "" ? undefined : Number(event.target.value) }, setForm)} />
                  </label>

                  <label className="text-sm font-bold text-ink dark:text-ink">
                    Offerings (comma-separated)
                    <FormInput
                      value={(vendor.offerings ?? []).join(", ")}
                      onChange={(event) =>
                        updateVendor(
                          index,
                          {
                            offerings: event.target.value
                              .split(",")
                              .map((offering) => offering.trim())
                              .filter(Boolean),
                          },
                          setForm,
                        )
                      }
                    />
                  </label>

                  <label className="text-sm font-bold text-ink dark:text-ink sm:col-span-2">
                    Description
                    <FormTextarea rows={2} value={vendor.description ?? ""} onChange={(event) => updateVendor(index, { description: event.target.value || undefined }, setForm)} />
                  </label>

                  <label className="flex items-center gap-3 text-sm font-bold text-ink dark:text-ink sm:col-span-2">
                    <FormCheckbox checked={vendor.availableOnSite} onChange={(event) => updateVendor(index, { availableOnSite: event.target.checked }, setForm)} />
                    Available on site
                  </label>
                </div>

                <button
                  type="button"
                  onClick={() => setForm((current) => ({ ...current, vendors: (current.vendors ?? []).filter((_, vendorIndex) => vendorIndex !== index) }))}
                  className="mt-4 text-sm font-bold text-danger underline decoration-danger-decoration underline-offset-4 hover:text-danger dark:text-danger"
                >
                  Remove vendor
                </button>
              </fieldset>
            ))}

            {(form.vendors ?? []).length === 0 && <p className="rounded-xl bg-surface-muted p-4 text-sm text-subtle dark:bg-surface-hover dark:text-body">No vendors added.</p>}
          </div>
        </FormSection>

        <FormSection aria-labelledby="event-links-title">
          <h2 id="event-links-title" className="text-xl font-extrabold text-ink dark:text-ink">
            Event links
          </h2>
          <p className="mt-1 text-sm text-body dark:text-body">Use the event selection link for a QR code, or share the workshop submission link with people who want to add a workshop.</p>

          {form._id ? (
            <div className="mt-5 space-y-4">
              <label className="block text-sm font-bold text-ink dark:text-ink">
                Select this event
                <div className="mt-1 flex flex-col gap-2 sm:flex-row">
                  <FormInput readOnly value={selectEventUrl} onFocus={(focusEvent) => focusEvent.currentTarget.select()} />
                  <FormButton type="button" className="shrink-0" onClick={() => void copyEventLink(selectEventUrl, "select")}>
                    {copiedEventLink === "select" ? "Copied!" : "Copy URL"}
                  </FormButton>
                </div>
              </label>
              <label className="block text-sm font-bold text-ink dark:text-ink">
                Add a workshop
                <div className="mt-1 flex flex-col gap-2 sm:flex-row">
                  <FormInput readOnly value={addWorkshopUrl} onFocus={(focusEvent) => focusEvent.currentTarget.select()} />
                  <FormButton type="button" className="shrink-0" onClick={() => void copyEventLink(addWorkshopUrl, "workshop")}>
                    {copiedEventLink === "workshop" ? "Copied!" : "Copy URL"}
                  </FormButton>
                </div>
              </label>
            </div>
          ) : (
            <p className="mt-4 rounded-xl bg-surface-muted p-4 text-sm text-subtle dark:bg-surface-hover dark:text-body">Save the event first to generate its links.</p>
          )}
        </FormSection>

        {/* //* Form messages */}
        {error && <FormMessage kind="error">{error}</FormMessage>}
        {notice && <FormMessage kind="notice">{notice}</FormMessage>}

        {/* //* Buttons */}
        <div className="flex flex-wrap gap-3">
          <FormButton variant="primary" type="submit" disabled={isSaving || isLoadingEvents}>
            {isSaving ? "Saving…" : form._id ? "Update event" : "Create event"}
          </FormButton>

          <FormButton type="button" onClick={() => chooseEvent("", events, setSelected_Id, setForm, setError, setNotice)}>
            Clear form
          </FormButton>

          {form._id && (
            <button
              type="button"
              onClick={() => deleteEvent(form, setIsSaving, setError, setNotice, setForm, setSelected_Id, setEvents)}
              disabled={isSaving || isLoadingEvents}
              className="rounded-xl border border-danger-line px-4 py-2.5 text-sm font-extrabold text-danger transition hover:bg-danger-surface disabled:cursor-wait disabled:opacity-50 dark:border-danger-line dark:text-danger dark:hover:bg-danger-surface/40"
            >
              {isSaving ? "Deleting…" : "Delete event"}
            </button>
          )}
        </div>
      </form>
    </section>
  );
};

export default EventPage;
