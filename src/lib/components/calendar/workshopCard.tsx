import type { Workshop } from "@/lib/types";

const categoryIcons: Record<string, string> = {
  aerial: "🎪",
  acro: "🤸",
  clowning: "🤡",
  "fire arts": "🔥",
  flow: "🪢",
  hoop: "⭕",
  juggling: "🤹",
  movement: "🤸",
  poi: "🪀",
  staff: "🪄",
};

const EventCard = ({ event, compact = false }: { event: Workshop; compact?: boolean }) => {
  const icon = event.icon ?? categoryIcons[event.category.toLowerCase()] ?? "🎪";

  if (compact) {
    return (
      <article className="flex h-full min-h-20 items-center gap-3 rounded-xl border border-[#453446] bg-[#211b24] p-3 transition hover:border-[#ff9d2f]">
        <span aria-hidden="true" className="shrink-0 text-2xl leading-none">{icon}</span>
        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-extrabold leading-tight text-[#f5f5f5]">{event.title}</h3>
          <p className="mt-1 text-xs text-[#c9c1cc]">{event.host}</p>
        </div>
        <span className="shrink-0 rounded-full bg-[#3a2a40] px-2 py-1 text-[0.65rem] font-bold text-[#e8c8f2]">
          {event.category}
        </span>
      </article>
    );
  }

  return (
    <article className="group relative flex min-h-64 flex-col overflow-hidden rounded-2xl border border-[#353535] bg-[#1a1a1a] p-5 shadow-[0_8px_30px_rgba(0,0,0,0.25)] transition duration-200 hover:-translate-y-1 hover:border-[#ff9d2f] hover:shadow-[0_14px_34px_rgba(0,0,0,0.4)] sm:p-6">
      <div className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-[#ef8354] via-[#f6bd60] to-[#84a59d]" />

      <div className="mb-5 flex items-start justify-between gap-4">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#2a211a] px-3 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#ffbd78]">{event.category}</span>
        <span aria-hidden="true" className="text-3xl leading-none">
          {icon}
        </span>
      </div>

      <h3 className="text-xl font-extrabold leading-tight tracking-[-0.03em] text-[#f5f5f5] sm:text-2xl">{event.title}</h3>
      {event.description && <p className="mt-3 text-sm leading-6 text-[#bdbdbd]">{event.description}</p>}

      <div className="mt-auto pt-6">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#353535] pt-4 text-sm font-semibold text-[#e7e7e7]">
          <span className="inline-flex items-center gap-2">
            <span aria-hidden="true" className="text-[#d6753c]">
              ◷
            </span>
            <time dateTime={`${event.date}T${event.start}`}>{event.start}</time>
            <span className="text-[#777777]">–</span>
            <time dateTime={`${event.date}T${event.end}`}>{event.end}</time>
          </span>
          {event.location && (
            <span className="inline-flex items-center gap-2 text-[#bdbdbd]">
              <span aria-hidden="true" className="text-[#d6753c]">
                ⌖
              </span>
              {event.location}
            </span>
          )}
        </div>
        <p className="mt-3 text-sm text-[#bdbdbd]">
          Led by <span className="font-bold text-[#f5f5f5]">{event.host}</span>
        </p>
      </div>
    </article>
  );
};

export default EventCard;
