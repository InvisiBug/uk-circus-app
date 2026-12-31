import { useEffect, useState } from "react";
import { workshopsApi } from "@/lib/api";
import { useAppContext } from "@/lib/context";
import { formatDate } from "@/lib/helpers";
import { FormButton, FormCheckbox, FormInput, FormLabel, FormMessage, FormSection, FormSelect, FormTextarea } from "@/lib/components";
import { emptyForm, type ApiWorkshop, type WorkshopForm, parseWorkshop, toTimeInput, change, startNew, editWorkshop, submitWorkshop, deleteWorkshop } from "./helpers";

const AdminWorkshopsPage = () => {
  const { event, setEvent, events, isLoadingEvents } = useAppContext();
  const eventId = event._id ?? "";
  const [workshops, setWorkshops] = useState<ApiWorkshop[]>([]);
  const [editingId, setEditingId] = useState("");
  const [form, setForm] = useState<WorkshopForm>(emptyForm());
  const [isLoadingWorkshops, setIsLoadingWorkshops] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const selectedEvent = events.find((option) => option._id === eventId);
  const workshopActionState = { eventId, editingId, form, setIsSaving, setError, setNotice, setForm, setEditingId, setWorkshops };

  useEffect(() => {
    if (!isLoadingEvents && events.length === 0) setError("Create an event first, then add its workshops here.");
  }, [events.length, isLoadingEvents]);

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

    workshopsApi
      .getWorkshops(eventId)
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
        <FormLabel className="min-w-64 flex-1 font-extrabold">
          Event
          <FormSelect
            value={eventId}
            disabled={isLoadingEvents || events.length === 0}
            onChange={(event) => {
              const selected = events.find((option) => option._id === event.target.value);
              if (selected) setEvent(selected.name);
              setEditingId("");
              setForm(emptyForm());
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
          ＋ New workshop
        </FormButton>
      </div>

      {selectedEvent && (
        <p className="mb-5 text-sm text-[#64748b] dark:text-[#a3a3a3]">
          Editing entries for <strong>{selectedEvent.name}</strong>.
        </p>
      )}

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(16rem,0.8fr)_minmax(0,1.2fr)]">
        <FormSection className="p-5" aria-labelledby="workshop-list-title">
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
                  onClick={() => {
                    editWorkshop(workshop, setEditingId, setForm, setError, setNotice);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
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
        </FormSection>

        <form onSubmit={(submitEvent) => submitWorkshop(submitEvent, workshopActionState)} className="space-y-5 rounded-2xl border border-[#d8deeb] bg-white/85 p-5 sm:p-7 dark:border-[#353535] dark:bg-[#1a1a1a]/85">
          <div>
            <h2 className="text-xl font-extrabold text-[#14213d] dark:text-[#f5f5f5]">{editingId ? "Update workshop" : "Add workshop"}</h2>
            {editingId && <p className="mt-1 break-all text-xs text-[#64748b] dark:text-[#a3a3a3]">Workshop ID: {editingId}</p>}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <FormLabel>
              Workshop name <span className="text-red-600">*</span>
              <FormInput required value={form.name} onChange={change("name", setForm)} />
            </FormLabel>

            <FormLabel>
              Prop / category
              <FormInput required value={form.prop} onChange={change("prop", setForm)} />
            </FormLabel>

            <FormLabel>
              Instructor
              <FormInput value={form.instructor} onChange={change("instructor", setForm)} />
            </FormLabel>

            <FormLabel>
              Day label (optional)
              <FormInput value={form.day} onChange={change("day", setForm)} />
            </FormLabel>

            <FormLabel>
              Date <span className="text-red-600">*</span>
              <FormInput required type="date" value={form.date} onChange={change("date", setForm)} />
            </FormLabel>

            <FormLabel>
              Level <span className="text-red-600">*</span>
              <FormSelect required value={form.level} onChange={change("level", setForm)}>
                <option value="">Select a level</option>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </FormSelect>
            </FormLabel>

            <FormLabel>
              Starts <span className="text-red-600">*</span>
              <FormInput required type="time" value={form.startTime} onChange={change("startTime", setForm)} />
            </FormLabel>

            <FormLabel>
              Ends <span className="text-red-600">*</span>
              <FormInput required type="time" value={form.endTime} onChange={change("endTime", setForm)} />
            </FormLabel>

            <FormLabel className="sm:col-span-2">
              Location
              <FormInput required value={form.location} onChange={change("location", setForm)} />
            </FormLabel>

            <FormLabel className="sm:col-span-2">
              Description
              <FormTextarea rows={4} value={form.description} onChange={change("description", setForm)} />
            </FormLabel>

            <label className="flex items-center gap-3 text-sm font-bold text-[#14213d] dark:text-[#f5f5f5] sm:col-span-2">
              <FormCheckbox checked={form.cancelled} onChange={(event) => setForm((current) => ({ ...current, cancelled: event.target.checked }))} />
              Cancelled
            </label>

            {form.cancelled && (
              <FormLabel className="sm:col-span-2">
                Cancellation notes
                <FormTextarea rows={2} value={form.cancelledNotes} onChange={change("cancelledNotes", setForm)} />
              </FormLabel>
            )}
          </div>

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
                className="rounded-xl border border-red-300 px-4 py-2.5 text-sm font-extrabold text-red-700 transition hover:bg-red-50 disabled:cursor-wait disabled:opacity-50 dark:border-red-900 dark:text-red-400 dark:hover:bg-red-950/40"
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
