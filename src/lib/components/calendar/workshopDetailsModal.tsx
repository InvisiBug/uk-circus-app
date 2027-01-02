import { useEffect, useRef, useState, type SubmitEvent } from "react";
import { FormButton, FormMessage, WorkshopForm as WorkshopFormFields, type WorkshopFormValues } from "@/lib/components";
import { useAppContext, useWorkshopContext } from "@/lib/context";
import { workshopsApi } from "@/lib/api";
import { formatDate } from "@/lib/helpers";
import { atTime, workshopToForm } from "@/lib/pages/adminPages/workshops/helpers";

const WorkshopDetailsModal = () => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { event, user } = useAppContext();
  const { selectedWorkshop, setSelectedWorkshop, setWorkshops } = useWorkshopContext();
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState<WorkshopFormValues | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedWorkshop && !dialog.open) dialog.showModal();
    if (!selectedWorkshop && dialog.open) dialog.close();
  }, [selectedWorkshop]);

  useEffect(() => {
    if (!selectedWorkshop) {
      setIsEditing(false);
      setForm(null);
      setError("");
      setNotice("");
    }
  }, [selectedWorkshop]);

  const editWorkshop = () => {
    if (!selectedWorkshop) return;
    setForm(workshopToForm(selectedWorkshop));
    setIsEditing(true);
    setError("");
    setNotice("");
  };

  const saveWorkshop = async (submitEvent: SubmitEvent<HTMLFormElement>) => {
    submitEvent.preventDefault();
    if (!selectedWorkshop || !event._id || !form) return;

    setIsSaving(true);
    setError("");
    setNotice("");
    const startTime = atTime(form.date, form.startTime);
    const endTime = atTime(form.date, form.endTime);
    if (endTime <= startTime) endTime.setUTCDate(endTime.getUTCDate() + 1);

    try {
      const savedWorkshop = await workshopsApi.saveWorkshop(event._id, selectedWorkshop.id, {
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
      });
      setWorkshops((current) => current.map((workshop) => (workshop.id === savedWorkshop.id ? savedWorkshop : workshop)));
      setSelectedWorkshop(savedWorkshop);
      setForm(workshopToForm(savedWorkshop));
      setIsEditing(false);
      setNotice("Workshop updated.");
    } catch (saveError: unknown) {
      setError(saveError instanceof Error ? saveError.message : "Could not save this workshop.");
    } finally {
      setIsSaving(false);
    }
  };

  if (!selectedWorkshop) {
    return <dialog ref={dialogRef} onClose={() => setSelectedWorkshop(null)} />;
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="workshop-dialog-title"
      onClose={() => setSelectedWorkshop(null)}
      onClick={(event) => {
        if (event.target === event.currentTarget) setSelectedWorkshop(null);
      }}
      className="m-auto max-h-[85vh] w-[min(92vw,38rem)] overflow-y-auto rounded-2xl border border-line bg-surface p-0 text-ink shadow-deep backdrop:bg-overlay/60 dark:border-line dark:bg-surface dark:text-ink"
    >
      <div className="relative p-5 sm:p-7">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-accent-muted dark:text-accent-muted">{selectedWorkshop.prop}</p>
            <h2 id="workshop-dialog-title" className="text-2xl font-extrabold leading-tight sm:text-3xl">
              {selectedWorkshop.name}
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close workshop details"
            onClick={() => setSelectedWorkshop(null)}
            className="shrink-0 rounded-lg px-2 py-1 text-2xl leading-none text-body hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand dark:text-body dark:hover:bg-surface-hover dark:focus-visible:outline-brand"
          >
            ×
          </button>
        </div>

        {isEditing && form ? (
          <form onSubmit={(submitEvent) => void saveWorkshop(submitEvent)} className="space-y-5">
            <WorkshopFormFields value={form} showAdminFields onChange={(field, value) => setForm((current) => (current ? { ...current, [field]: value } : current))} />
            {error && <FormMessage kind="error">{error}</FormMessage>}
            {notice && <FormMessage kind="notice">{notice}</FormMessage>}
            <div className="flex flex-wrap gap-3">
              <FormButton variant="primary" type="submit" disabled={isSaving}>
                {isSaving ? "Saving…" : "Save changes"}
              </FormButton>
              <FormButton
                type="button"
                disabled={isSaving}
                onClick={() => {
                  setIsEditing(false);
                  setForm(null);
                  setError("");
                  setNotice("");
                }}
              >
                Cancel
              </FormButton>
            </div>
          </form>
        ) : (
          <>
            {notice && (
              <FormMessage kind="notice" className="mb-4">
                {notice}
              </FormMessage>
            )}

            <dl className="grid grid-cols-1 gap-3 rounded-xl bg-surface-detail p-4 text-sm sm:grid-cols-2 dark:bg-surface-hover">
              <div>
                <dt className="font-bold text-body dark:text-body">Date</dt>
                <dd className="mt-0.5">{formatDate(new Date(selectedWorkshop.date))}</dd>
              </div>
              <div>
                <dt className="font-bold text-body dark:text-body">Time</dt>
                <dd className="mt-0.5">
                  {formatTime(selectedWorkshop.startTime)}–{formatTime(selectedWorkshop.endTime)}
                </dd>
              </div>
              <div>
                <dt className="font-bold text-body dark:text-body">Location</dt>
                <dd className="mt-0.5">{selectedWorkshop.location || "To be announced"}</dd>
              </div>
              <div>
                <dt className="font-bold text-body dark:text-body">Instructor</dt>
                <dd className="mt-0.5">{selectedWorkshop.instructor || "To be announced"}</dd>
              </div>
            </dl>

            <section className="mt-5">
              <h3 className="text-sm font-extrabold uppercase tracking-wide">About this workshop</h3>
              <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-body dark:text-body">{selectedWorkshop.description || "No additional description is available."}</p>
            </section>
            <div className="mt-6 flex justify-end">
              <FormButton variant="primary" type="button" onClick={editWorkshop}>
                Edit workshop
              </FormButton>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
};

export default WorkshopDetailsModal;

function formatTime(value: string) {
  const date = new Date(value);
  return `${String(date.getUTCHours()).padStart(2, "0")}:${String(date.getUTCMinutes()).padStart(2, "0")}`;
}
