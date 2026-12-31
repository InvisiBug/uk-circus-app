import { useEffect, useRef } from "react";
import { useWorkshopContext } from "@/lib/context";
import { formatDate } from "@/lib/helpers";

const WorkshopDetailsModal = () => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { selectedWorkshop, setSelectedWorkshop } = useWorkshopContext();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedWorkshop && !dialog.open) dialog.showModal();
    if (!selectedWorkshop && dialog.open) dialog.close();
  }, [selectedWorkshop]);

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
      className="m-auto max-h-[85vh] w-[min(92vw,38rem)] overflow-y-auto rounded-2xl border border-[#d8deeb] bg-white p-0 text-[#14213d] shadow-2xl backdrop:bg-black/60 dark:border-[#353535] dark:bg-[#1a1a1a] dark:text-[#f5f5f5]"
    >
      <div className="relative p-5 sm:p-7">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-[#80649a] dark:text-[#c5a9dc]">{selectedWorkshop.prop}</p>
            <h2 id="workshop-dialog-title" className="text-2xl font-extrabold leading-tight sm:text-3xl">{selectedWorkshop.name}</h2>
          </div>
          <button
            type="button"
            aria-label="Close workshop details"
            onClick={() => setSelectedWorkshop(null)}
            className="shrink-0 rounded-lg px-2 py-1 text-2xl leading-none text-[#4f5d75] hover:bg-[#eef2ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d96800] dark:text-[#bdbdbd] dark:hover:bg-[#242424] dark:focus-visible:outline-[#ff9d2f]"
          >
            ×
          </button>
        </div>

        <dl className="grid grid-cols-1 gap-3 rounded-xl bg-[#f4f6fb] p-4 text-sm sm:grid-cols-2 dark:bg-[#242424]">
          <div>
            <dt className="font-bold text-[#4f5d75] dark:text-[#bdbdbd]">Date</dt>
            <dd className="mt-0.5">{formatDate(new Date(selectedWorkshop.date))}</dd>
          </div>
          <div>
            <dt className="font-bold text-[#4f5d75] dark:text-[#bdbdbd]">Time</dt>
            <dd className="mt-0.5">{formatTime(selectedWorkshop.startTime)}–{formatTime(selectedWorkshop.endTime)}</dd>
          </div>
          <div>
            <dt className="font-bold text-[#4f5d75] dark:text-[#bdbdbd]">Location</dt>
            <dd className="mt-0.5">{selectedWorkshop.location || "To be announced"}</dd>
          </div>
          <div>
            <dt className="font-bold text-[#4f5d75] dark:text-[#bdbdbd]">Instructor</dt>
            <dd className="mt-0.5">{selectedWorkshop.instructor || "To be announced"}</dd>
          </div>
        </dl>

        <section className="mt-5">
          <h3 className="text-sm font-extrabold uppercase tracking-wide">About this workshop</h3>
          <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-[#4f5d75] dark:text-[#bdbdbd]">
            {selectedWorkshop.description || "No additional description is available."}
          </p>
        </section>
      </div>
    </dialog>
  );
};

export default WorkshopDetailsModal;

function formatTime(value: string) {
  const date = new Date(value);
  return `${String(date.getUTCHours()).padStart(2, "0")}:${String(date.getUTCMinutes()).padStart(2, "0")}`;
}
