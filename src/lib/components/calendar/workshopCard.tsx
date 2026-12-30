import type { Workshop } from "@/lib/types";
import { useAppContext } from "@/lib/context";

const categoryColours: Record<string, string> = {
  poi: "#80649a",
  staff: "#765f91",
  "aerial silks": "#986b9b",
  "aerial hoop": "#865b8c",
  "aerial trapeze": "#765276",
  "aerial rope": "#705d91",
  "hammock (sling)": "#a477a2",
  straps: "#9b657d",
  "doubles trapeze": "#a56883",
  "juggling balls": "#b4774e",
  "juggling clubs": "#a85e58",
  "juggling rings": "#ae8a4e",
  juggling: "#b4784f",
  diabolo: "#ad6662",
  "contact juggling": "#a27d50",
  "cigar boxes": "#917747",
  "devil sticks": "#a27b50",
  "flower stick": "#9b6571",
  "rope dart": "#a77555",
  "hula hoop": "#80649a",
  "multiple hoops": "#786393",
  whip: "#815b5b",
  "fire arts": "#b4774e",
  clowning: "#a56872",
  "acro / partner acro": "#a85e58",
  acrobatics: "#a85e58",
  handstands: "#995b59",
  "balance (e.g. slackline)": "#5f8875",
  slackline: "#5f8875",
  "object manipulation": "#56817b",
  hoop: "#80649a",
  aerial: "#865b8c",
  acro: "#a85e58",
  flow: "#5c8290",
  movement: "#647e9a",
  performance: "#986b9b",
  circus: "#a87950",
  public: "#647e9a",
  "public event": "#647e9a",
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

const EventCard = ({ workshop, compact = false }: { workshop: Workshop; compact?: boolean }) => {
  const { theme } = useAppContext();

  const icon = workshop.icon ?? categoryIcons[workshop.category.toLowerCase()] ?? "🎪";
  const categoryColour = categoryColours[workshop.category.trim().toLowerCase()] ?? "#a87950";
  const categoryStyle = {
    color: categoryColour,
    backgroundColor: `color-mix(in srgb, ${categoryColour} 10%, transparent)`,
    borderColor: `color-mix(in srgb, ${categoryColour} 30%, transparent)`,
  };

  const backgroundClass = theme === "dark" ? "bg-black/20" : "bg-white/20";
  const description = workshop.description && workshop.description.length > DESCRIPTION_LIMIT ? `${workshop.description.slice(0, DESCRIPTION_LIMIT).trimEnd()}…` : workshop.description;

  if (compact) {
    return (
      <article className={`theme-workshop ${backgroundClass} theme-border flex h-full min-h-12 flex-col items-start gap-1 rounded-md border p-1 transition sm:min-h-20 sm:flex-row sm:items-center sm:gap-3 sm:rounded-lg sm:p-3`}>
        <span aria-hidden="true" className="shrink-0 text-lg leading-none sm:text-2xl">
          {icon}
        </span>
        <div className="min-w-0 w-full flex-1">
          <h3 className="theme-text wrap-break-word text-xs font-extrabold leading-tight sm:text-sm">{workshop.title}</h3>
          <p className="theme-muted mt-1 wrap-break-word text-[0.65rem] sm:text-xs">{workshop.host}</p>
        </div>
        <span style={categoryStyle} className="theme-workshop-chip max-w-full shrink rounded-full border px-1.5 py-0.5 text-[0.6rem] font-bold sm:px-2 sm:py-1 sm:text-[0.65rem]">
          {workshop.category}
        </span>
      </article>
    );
  }

  return (
    <article
      className={`theme-workshop ${backgroundClass} theme-border group relative flex min-h-48 flex-col overflow-hidden rounded-lg border p-4 shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(0,0,0,0.18)]`}
    >
      <div style={{ backgroundColor: categoryColour }} className="absolute inset-x-0 top-0 h-1" />

      <div className="mb-3 flex items-start justify-between gap-3">
        <span style={categoryStyle} className="theme-workshop-chip inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-bold uppercase tracking-[0.12em]">
          {workshop.category}
        </span>
        <span aria-hidden="true" className="text-3xl leading-none">
          {icon}
        </span>
      </div>

      <h3 className="theme-text text-lg font-extrabold leading-tight tracking-[-0.03em] sm:text-xl">{workshop.title}</h3>
      {description && <p className="theme-muted mt-2 text-sm leading-5">{description}</p>}

      <div className="mt-auto pt-3">
        <div className="theme-border theme-text flex flex-wrap items-center gap-x-4 gap-y-2 border-t pt-4 text-sm font-semibold">
          {workshop.location && (
            <span className="theme-muted inline-flex items-center gap-2">
              <span aria-hidden="true" className="theme-accent-text">
                ⌖
              </span>
              {workshop.location}
            </span>
          )}
        </div>
        <p className="theme-muted mt-2 text-sm">
          Led by <span className="theme-text font-bold">{workshop.host}</span>
        </p>
      </div>
    </article>
  );
};

export default EventCard;
