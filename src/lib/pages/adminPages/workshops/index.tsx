import { useEffect, useState } from "react";
import { useAppContext, useWorkshopContext } from "@/lib/context";
import { formatDate } from "@/lib/helpers";
import { FormButton, FormLabel, FormMessage, FormSection, FormSelect, WorkshopForm as WorkshopFormFields } from "@/lib/components";
import { emptyWorkshopForm, type WorkshopForm, toTimeInput, change, startNew, editWorkshop, submitWorkshop, deleteWorkshop } from "./helpers";

const AdminWorkshopsPage = () => {
  const { event, setEvent, events, isLoadingEvents } = useAppContext();
  const { workshops, setWorkshops, isLoadingWorkshops } = useWorkshopContext();
  const eventId = event._id ?? "";
  const [editingId, setEditingId] = useState("");
  const [form, setForm] = useState<WorkshopForm>(emptyWorkshopForm());
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const selectedEvent = events.find((option) => option._id === eventId);
  const workshopActionState = { eventId, editingId, form, setIsSaving, setError, setNotice, setForm, setEditingId, setWorkshops };

  useEffect(() => {
    if (!isLoadingEvents && events.length === 0) setError("Create an event first, then add its workshops here.");
  }, [events.length, isLoadingEvents]);

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-8 sm:py-14" aria-labelledby="workshop-admin-title">
      <header className="mb-8">
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand dark:text-brand">Workshop management</p>

        <h1 id="workshop-admin-title" className="mt-2 text-4xl font-black tracking-tight text-ink dark:text-ink">
          Workshop admin
        </h1>

        <p className="mt-3 max-w-2xl leading-7 text-body dark:text-body">Select an event to add a workshop or update one of its existing entries.</p>
      </header>

      <div className="mb-6 flex flex-wrap items-end gap-3">
        <FormLabel className="min-w-64 flex-1 font-extrabold">
          Event
          <FormSelect
            value={eventId}
            disabled={isLoadingEvents || events.length === 0}
            onChange={(event) => {
              const selected = events.find((option) => option._id === event.target.value);
              if (selected?._id) setEvent(selected._id);
              setEditingId("");
              setForm(emptyWorkshopForm());
              setError("");
              setNotice("");
            }}
          >
            {events.map((event) => (
              <option key={event._id} value={event._id}>
                {event.name}
              </option>
            ))}
          </FormSelect>
        </FormLabel>

        <FormButton type="button" onClick={() => startNew(selectedEvent, setEditingId, setForm, setError, setNotice)} disabled={!eventId}>
          + New workshop
        </FormButton>
      </div>

      {selectedEvent && (
        <p className="mb-5 text-sm text-subtle dark:text-subtle">
          Editing entries for <strong>{selectedEvent.name}</strong>.
        </p>
      )}

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(16rem,0.8fr)_minmax(0,1.2fr)]">
        <FormSection className="order-2 p-5 lg:order-1" aria-labelledby="workshop-list-title">
          <h2 id="workshop-list-title" className="text-xl font-extrabold text-ink dark:text-ink">
            Workshop entries
          </h2>

          {isLoadingWorkshops && <p className="mt-4 text-sm text-subtle dark:text-subtle">Loading workshops…</p>}

          {!isLoadingWorkshops && workshops.length === 0 && <p className="mt-4 text-sm text-subtle dark:text-subtle">No workshops for this event yet.</p>}

          <ul className="mt-4 space-y-2">
            {workshops.map((workshop) => (
              <li key={workshop.id}>
                <button
                  type="button"
                  onClick={() => {
                    editWorkshop(workshop, setEditingId, setForm, setError, setNotice);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  aria-pressed={editingId === workshop.id}
                  className={`w-full rounded-xl border px-3 py-3 text-left transition ${editingId === workshop.id ? "border-brand bg-brand-soft/70 dark:border-brand dark:bg-brand-soft/70" : "border-line hover:bg-surface-muted dark:border-line dark:hover:bg-surface-hover"}`}
                >
                  <span className="block font-extrabold text-ink dark:text-ink">{workshop.name}</span>

                  <span className="mt-1 block text-xs text-subtle dark:text-subtle">
                    {formatDate(new Date(workshop.date))} · {toTimeInput(workshop.startTime)}–{toTimeInput(workshop.endTime)}
                  </span>

                  {workshop.cancelled && <span className="mt-1 inline-block text-xs font-bold text-danger dark:text-danger">Cancelled</span>}
                </button>
              </li>
            ))}
          </ul>
        </FormSection>

        <form onSubmit={(submitEvent) => submitWorkshop(submitEvent, workshopActionState)} className="order-1 space-y-5 rounded-2xl border border-line bg-surface/85 p-5 sm:p-7 lg:order-2 dark:border-line dark:bg-surface/85">
          <div>
            <h2 className="text-xl font-extrabold text-ink dark:text-ink">{editingId ? "Update workshop" : "Add workshop"}</h2>
            {editingId && <p className="mt-1 break-all text-xs text-subtle dark:text-subtle">Workshop ID: {editingId}</p>}
          </div>

          <WorkshopFormFields value={form} showAdminFields onChange={(field, value) => setForm((current) => ({ ...current, [field]: value }))} />

          {error && <FormMessage kind="error">{error}</FormMessage>}
          {notice && <FormMessage kind="notice">{notice}</FormMessage>}

          <div className="flex flex-wrap gap-3">
            <FormButton variant="primary" type="submit" disabled={!eventId || isSaving || isLoadingWorkshops}>
              {isSaving ? "Saving…" : editingId ? "Update workshop" : "Create workshop"}
            </FormButton>
            <FormButton type="button" onClick={() => startNew(selectedEvent, setEditingId, setForm, setError, setNotice)}>
              Clear form
            </FormButton>
            {editingId && (
              <button
                type="button"
                onClick={() => deleteWorkshop({ ...workshopActionState, selectedEvent })}
                disabled={isSaving || isLoadingWorkshops}
                className="rounded-xl border border-danger-line px-4 py-2.5 text-sm font-extrabold text-danger transition hover:bg-danger-surface disabled:cursor-wait disabled:opacity-50 dark:border-danger-line dark:text-danger dark:hover:bg-danger-surface/40"
              >
                {isSaving ? "Deleting…" : "Delete workshop"}
              </button>
            )}
          </div>
        </form>
      </div>
    </section>
  );
};

export default AdminWorkshopsPage;
