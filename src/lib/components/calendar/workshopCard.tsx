import type { ApiWorkshop } from "@/lib/types";
import { useAppContext, useWorkshopContext } from "@/lib/context";

const categoryColours: Record<string, string> = {
  poi: "var(--category-poi)",
  staff: "var(--category-staff)",
  "aerial silks": "var(--category-aerial-silks)",
  "aerial hoop": "var(--category-aerial-hoop)",
  "aerial trapeze": "var(--category-aerial-trapeze)",
  "aerial rope": "var(--category-aerial-rope)",
  "hammock (sling)": "var(--category-hammock)",
  straps: "var(--category-straps)",
  "doubles trapeze": "var(--category-doubles-trapeze)",
  "juggling balls": "var(--category-juggling-balls)",
  "juggling clubs": "var(--category-juggling-clubs)",
  "juggling rings": "var(--category-juggling-rings)",
  juggling: "var(--category-juggling)",
  diabolo: "var(--category-diabolo)",
  "contact juggling": "var(--category-contact-juggling)",
  "cigar boxes": "var(--category-cigar-boxes)",
  "devil sticks": "var(--category-devil-sticks)",
  "flower stick": "var(--category-flower-stick)",
  "rope dart": "var(--category-rope-dart)",
  "hula hoop": "var(--category-poi)",
  "multiple hoops": "var(--category-multiple-hoops)",
  whip: "var(--category-whip)",
  "fire arts": "var(--category-fire-arts)",
  clowning: "var(--category-clowning)",
  "acro / partner acro": "var(--category-acro)",
  acrobatics: "var(--category-acro)",
  handstands: "var(--category-handstands)",
  "balance (e.g. slackline)": "var(--category-balance)",
  slackline: "var(--category-balance)",
  "object manipulation": "var(--category-object-manipulation)",
  hoop: "var(--category-hoop)",
  aerial: "var(--category-aerial)",
  acro: "var(--category-acro)",
  flow: "var(--category-flow)",
  movement: "var(--category-movement)",
  performance: "var(--category-performance)",
  circus: "var(--category-circus)",
  public: "var(--category-public)",
  "public event": "var(--category-public)",
};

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

const DESCRIPTION_LIMIT = 50;

const EventCard = ({ workshop, compact = false }: { workshop: ApiWorkshop; compact?: boolean }) => {
  const { theme } = useAppContext();
  const { setSelectedWorkshop } = useWorkshopContext();

  const icon = categoryIcons[workshop.prop.toLowerCase()] ?? "🎪";
  const categoryColour = categoryColours[workshop.prop.trim().toLowerCase()] ?? "var(--category-circus)";
  const categoryStyle = {
    color: categoryColour,
    backgroundColor: `color-mix(in srgb, ${categoryColour} 10%, transparent)`,
    borderColor: `color-mix(in srgb, ${categoryColour} 30%, transparent)`,
  };

  const backgroundClass = theme === "dark" ? "bg-overlay/20" : "bg-surface/20";
  const description = workshop.description && workshop.description.length > DESCRIPTION_LIMIT ? `${workshop.description.slice(0, DESCRIPTION_LIMIT).trimEnd()}…` : workshop.description;

  if (compact) {
    return (
      <button type="button" onClick={() => setSelectedWorkshop(workshop)} className={`cursor-pointer border border-line ${backgroundClass} flex h-full min-h-12 w-full flex-col items-start gap-1 rounded-md p-1 text-left transition hover:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand dark:border-line dark:hover:border-brand dark:focus-visible:outline-brand sm:min-h-20 sm:flex-row sm:items-center sm:gap-3 sm:rounded-lg sm:p-3`}>
        <span aria-hidden="true" className="shrink-0 text-lg leading-none sm:text-2xl">
          {icon}
        </span>
        <div className="min-w-0 w-full flex-1">
          <h3 className="wrap-break-word text-[0.65rem] font-semibold leading-tight text-ink dark:text-ink sm:text-xs">{workshop.name}</h3>
          <p className="mt-1 wrap-break-word text-[0.65rem] text-body dark:text-body sm:text-xs">{workshop.instructor}</p>
        </div>
        <span style={categoryStyle} className="max-w-full shrink rounded-full border px-1.5 py-0.5 text-[0.6rem] font-bold sm:px-2 sm:py-1 sm:text-[0.65rem]">
          {workshop.prop}
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setSelectedWorkshop(workshop)}
      className={`group relative flex h-full min-h-48 w-full cursor-pointer flex-col overflow-hidden rounded-lg border border-line ${backgroundClass} p-4 text-left text-ink shadow-workshop transition duration-200 hover:-translate-y-1 hover:border-brand hover:shadow-workshop-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand dark:border-line dark:text-ink dark:hover:border-brand dark:focus-visible:outline-brand`}
    >
      <div style={{ backgroundColor: categoryColour }} className="absolute inset-x-0 top-0 h-1" />

      <div className="mb-3 flex items-start justify-between gap-3">
        <span style={categoryStyle} className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-bold uppercase tracking-[0.12em]">
          {workshop.prop}
        </span>
        <span aria-hidden="true" className="text-3xl leading-none">
          {icon}
        </span>
      </div>

      <h3 className="text-base font-semibold leading-tight tracking-[-0.03em] sm:text-lg">{workshop.name}</h3>
      {description && <p className="mt-2 text-sm leading-5 text-body dark:text-body">{description}</p>}

      <div className="mt-auto border-t border-line pt-3 dark:border-line">
        <p className="mt-2 text-sm text-body dark:text-body">
          Led by <span className="font-bold text-ink dark:text-ink">{workshop.instructor}</span>
        </p>
      </div>
    </button>
  );
};

export default EventCard;
