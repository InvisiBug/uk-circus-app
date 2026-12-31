import type { Dispatch, SetStateAction, SubmitEvent } from "react";
import type { Event, EventVendor } from "@/lib/types";
import { eventsApi } from "@/lib/api";

export const parseEvent = (event: Event): Event => {
  const dateValue = (value: Date | string | null | undefined) => {
    if (!value) return null;
    const date = value instanceof Date ? value : new Date(value);
    return Number.isNaN(date.getTime()) ? null : date;
  };

  return {
    ...event,
    _id: event._id ?? event.id,
    dates: {
      start: dateValue(event.dates?.start),
      finish: dateValue(event.dates?.finish),
    },
  };
};

export const emptyEvent = (): Event => ({
  name: "",
  description: "",
  dates: { start: null, finish: null },
  vendors: [],
});

export const chooseEvent = (_id: string, events: Event[], setSelected_Id: Setter<string>, setForm: Setter<Event>, setError: Setter<string>, setNotice: Setter<string>) => {
  setSelected_Id(_id);

  const selected = events.find((event) => event._id === _id);

  setForm(selected ? { ...selected, dates: { ...selected.dates }, vendors: selected.vendors?.map((vendor) => ({ ...vendor })) ?? [] } : emptyEvent());
  setError("");
  setNotice("");
};

type Setter<T> = Dispatch<SetStateAction<T>>;

export const updateVendor = (index: number, updates: Partial<EventVendor>, setForm: Setter<Event>) => {
  setForm((current) => ({
    ...current,
    vendors: (current.vendors ?? []).map((vendor, vendorIndex) => (vendorIndex === index ? { ...vendor, ...updates } : vendor)),
  }));
};

export const submit = async (
  submitEvent: SubmitEvent<HTMLFormElement>,
  form: Event,
  setIsSaving: Setter<boolean>,
  setError: Setter<string>,
  setNotice: Setter<string>,
  setForm: Setter<Event>,
  setSelected_Id: Setter<string>,
  setEvents: Setter<Event[]>,
) => {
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
    const { event: responseEvent, status } = await eventsApi.saveEvent(payload);
    const savedEvent = parseEvent(responseEvent);

    setForm(savedEvent);

    setSelected_Id(savedEvent._id ?? "");

    setEvents((current) => {
      const existingIndex = current.findIndex((event) => event._id === savedEvent._id || event.name === savedEvent.name);
      if (existingIndex < 0) return [...current, savedEvent].sort((a, b) => a.name.localeCompare(b.name));
      return current.map((event, index) => (index === existingIndex ? savedEvent : event));
    });

    setNotice(isUpdate ? "Event updated." : status === 201 ? "Event created." : "Matching event updated.");
  } catch (saveError: unknown) {
    setError(saveError instanceof Error ? saveError.message : "Could not save this event.");
  } finally {
    setIsSaving(false);
  }
};

export const deleteEvent = async (form: Event, setIsSaving: Setter<boolean>, setError: Setter<string>, setNotice: Setter<string>, setForm: Setter<Event>, setSelected_Id: Setter<string>, setEvents: Setter<Event[]>) => {
  if (!form._id) return;
  if (!window.confirm(`Delete “${form.name}” and its workshops? This cannot be undone.`)) return;

  setIsSaving(true);
  setError("");
  setNotice("");

  try {
    await eventsApi.deleteEvent(form._id);

    const deletedId = form._id;
    setEvents((current) => current.filter((event) => event._id !== deletedId));

    setSelected_Id("");

    setForm(emptyEvent());

    setNotice("Event deleted.");
  } catch (deleteError: unknown) {
    setError(deleteError instanceof Error ? deleteError.message : "Could not delete this event.");
  } finally {
    setIsSaving(false);
  }
};
