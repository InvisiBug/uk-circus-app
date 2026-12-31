import type { ChangeEvent, Dispatch, SetStateAction, SubmitEvent } from "react";
import { workshopsApi } from "@/lib/api";
import { dateToInputValue } from "@/lib/helpers";
import type { Event, EventWorkshop } from "@/lib/types";

export type ApiWorkshop = EventWorkshop & { id: string; eventId: string };
export type WorkshopForm = {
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
type Setter<T> = Dispatch<SetStateAction<T>>;
type WorkshopField = Exclude<keyof WorkshopForm, "cancelled">;

export const emptyForm = (date = ""): WorkshopForm => ({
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

export const change = (field: WorkshopField, setForm: Setter<WorkshopForm>) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
  setForm((current) => ({ ...current, [field]: event.target.value }));
};

export const startNew = (selectedEvent: Event | undefined, setEditingId: Setter<string>, setForm: Setter<WorkshopForm>, setError: Setter<string>, setNotice: Setter<string>) => {
  setEditingId("");
  setForm(emptyForm(dateToInputValue(selectedEvent?.dates.start ?? null)));
  setError("");
  setNotice("");
};

export const editWorkshop = (workshop: ApiWorkshop, setEditingId: Setter<string>, setForm: Setter<WorkshopForm>, setError: Setter<string>, setNotice: Setter<string>) => {
  setEditingId(workshop.id);
  setForm(workshopToForm(workshop));
  setError("");
  setNotice("");
};

function workshopToForm(workshop: ApiWorkshop): WorkshopForm {
  return {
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
  };
}

type WorkshopActionState = {
  eventId: string;
  editingId: string;
  form: WorkshopForm;
  setIsSaving: Setter<boolean>;
  setError: Setter<string>;
  setNotice: Setter<string>;
  setForm: Setter<WorkshopForm>;
  setEditingId: Setter<string>;
  setWorkshops: Setter<ApiWorkshop[]>;
};

export async function submitWorkshop(submitEvent: SubmitEvent<HTMLFormElement>, state: WorkshopActionState) {
  const { eventId, editingId, form, setIsSaving, setError, setNotice, setForm, setEditingId, setWorkshops } = state;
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
    const savedWorkshop = parseWorkshop(await workshopsApi.saveWorkshop(eventId, editingId || undefined, payload));
    setWorkshops((current) => {
      const index = current.findIndex((workshop) => workshop.id === savedWorkshop.id);
      if (index < 0) return [...current, savedWorkshop].sort(compareWorkshops);
      return current.map((workshop) => (workshop.id === savedWorkshop.id ? savedWorkshop : workshop)).sort(compareWorkshops);
    });
    setEditingId(savedWorkshop.id);
    setForm(workshopToForm(savedWorkshop));
    setNotice(editingId ? "Workshop updated." : "Workshop created.");
  } catch (saveError: unknown) {
    setError(saveError instanceof Error ? saveError.message : "Could not save this workshop.");
  } finally {
    setIsSaving(false);
  }
}

export async function deleteWorkshop(state: WorkshopActionState & { selectedEvent: Event | undefined }) {
  const { eventId, editingId, form, selectedEvent, setIsSaving, setError, setNotice, setForm, setEditingId, setWorkshops } = state;
  if (!eventId || !editingId) return;
  if (!window.confirm(`Delete “${form.name || "this workshop"}”? This cannot be undone.`)) return;

  setIsSaving(true);
  setError("");
  setNotice("");

  try {
    await workshopsApi.deleteWorkshop(eventId, editingId);

    setWorkshops((current) => current.filter((workshop) => workshop.id !== editingId));
    setEditingId("");
    setForm(emptyForm(dateToInputValue(selectedEvent?.dates.start ?? null)));
    setNotice("Workshop deleted.");
  } catch (deleteError: unknown) {
    setError(deleteError instanceof Error ? deleteError.message : "Could not delete this workshop.");
  } finally {
    setIsSaving(false);
  }
}

export function parseEvent(event: Event): Event {
  return {
    ...event,
    _id: event._id,
    dates: {
      start: parseDate(event.dates?.start),
      finish: parseDate(event.dates?.finish),
    },
  };
}

export function parseWorkshop(workshop: ApiWorkshop): ApiWorkshop {
  return {
    ...workshop,
    date: parseDate(workshop.date) ?? new Date(NaN),
    startTime: parseDate(workshop.startTime) ?? new Date(NaN),
    endTime: parseDate(workshop.endTime) ?? new Date(NaN),
  };
}

export function parseDate(value: Date | string | null | undefined): Date | null {
  if (!value) return null;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function atTime(date: string, time: string) {
  return new Date(`${date}T${time}:00.000Z`);
}

export function toTimeInput(date: Date) {
  return `${String(date.getUTCHours()).padStart(2, "0")}:${String(date.getUTCMinutes()).padStart(2, "0")}`;
}

export function compareWorkshops(left: ApiWorkshop, right: ApiWorkshop) {
  return left.date.getTime() - right.date.getTime() || left.startTime.getTime() - right.startTime.getTime() || left.name.localeCompare(right.name);
}
