import type { Workshop } from "@/lib/types";
import { useAppContext, useWorkshopContext } from "@/lib/context";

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
  const { setSelectedWorkshop } = useWorkshopContext();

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
      <button type="button" onClick={() => setSelectedWorkshop(workshop)} className={`cursor-pointer border border-[#d8deeb] ${backgroundClass} flex h-full min-h-12 w-full flex-col items-start gap-1 rounded-md p-1 text-left transition hover:border-[#d96800] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d96800] dark:border-[#353535] dark:hover:border-[#ff9d2f] dark:focus-visible:outline-[#ff9d2f] sm:min-h-20 sm:flex-row sm:items-center sm:gap-3 sm:rounded-lg sm:p-3`}>
        <span aria-hidden="true" className="shrink-0 text-lg leading-none sm:text-2xl">
          {icon}
        </span>
        <div className="min-w-0 w-full flex-1">
          <h3 className="wrap-break-word text-xs font-extrabold leading-tight text-[#14213d] dark:text-[#f5f5f5] sm:text-sm">{workshop.title}</h3>
          <p className="mt-1 wrap-break-word text-[0.65rem] text-[#4f5d75] dark:text-[#bdbdbd] sm:text-xs">{workshop.host}</p>
        </div>
        <span style={categoryStyle} className="max-w-full shrink rounded-full border px-1.5 py-0.5 text-[0.6rem] font-bold sm:px-2 sm:py-1 sm:text-[0.65rem]">
          {workshop.category}
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setSelectedWorkshop(workshop)}
      className={`group relative flex h-full min-h-48 w-full cursor-pointer flex-col overflow-hidden rounded-lg border border-[#d8deeb] ${backgroundClass} p-4 text-left text-[#14213d] shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition duration-200 hover:-translate-y-1 hover:border-[#d96800] hover:shadow-[0_14px_34px_rgba(0,0,0,0.18)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d96800] dark:border-[#353535] dark:text-[#f5f5f5] dark:hover:border-[#ff9d2f] dark:focus-visible:outline-[#ff9d2f]`}
    >
      <div style={{ backgroundColor: categoryColour }} className="absolute inset-x-0 top-0 h-1" />

      <div className="mb-3 flex items-start justify-between gap-3">
        <span style={categoryStyle} className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-bold uppercase tracking-[0.12em]">
          {workshop.category}
        </span>
        <span aria-hidden="true" className="text-3xl leading-none">
          {icon}
        </span>
      </div>

      <h3 className="text-lg font-extrabold leading-tight tracking-[-0.03em] sm:text-xl">{workshop.title}</h3>
      {description && <p className="mt-2 text-sm leading-5 text-[#4f5d75] dark:text-[#bdbdbd]">{description}</p>}

      <div className="mt-auto pt-3">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#d8deeb] pt-4 text-sm font-semibold dark:border-[#353535]">
          {workshop.location && (
            <span className="inline-flex items-center gap-2 text-[#4f5d75] dark:text-[#bdbdbd]">
              <span aria-hidden="true" className="text-[#d96800] dark:text-[#ff9d2f]">
                ⌖
              </span>
              {workshop.location}
            </span>
          )}
        </div>
        <p className="mt-2 text-sm text-[#4f5d75] dark:text-[#bdbdbd]">
          Led by <span className="font-bold text-[#14213d] dark:text-[#f5f5f5]">{workshop.host}</span>
        </p>
      </div>
    </button>
  );
};

export default EventCard;
