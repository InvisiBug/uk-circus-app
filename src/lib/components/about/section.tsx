import type { FC } from "react";
import AssetImage from "../assetImage";
import { ExperienceDetails } from "@/lib/components";

const Section: FC<Props> = ({ title, data }) => {
  return (
    <section className="mt-5 rounded-2xl border border-(--line) bg-(--surface) p-5">
      <h1 className={"text-2xl font-semibold"}>{title}</h1>

      <ul className="mt-4 grid gap-4 list-none p-0">
        {data.map((job) => {
          const name = "company" in job ? job.company : job.event;

          return (
            <li key={name} className="rounded-xl border border-(--line) bg-(--surface-soft) p-4">
              <div className="flex items-center gap-4">
                <AssetImage imagePath={job.imageSrc} alt={`${name} logo`} className="h-14 w-14 rounded-md border-(--line) object-contain" loading="lazy" />
                <h3 className="m-0 leading-tight ">{name}</h3>
              </div>

              <ul className="mt-3 grid gap-3 list-none p-0">
                {job.entries.map((entry) => (
                  <li key={`${entry.title}-${name}-${entry.period ?? ""}`} className="rounded-lg border border-(--line) bg-(--surface) p-3">
                    <p className="m-0 text-[1.05rem] text-(--text)">{entry.title}</p>

                    <div className="flex items-start ml-4">
                      <div className="min-w-0">
                        <p className="m-0 text-(--text)">{entry.period}</p>
                        <p className="mt-0 mb-2 text-(--text)">{entry.location}</p>

                        <ExperienceDetails details={entry.details} />
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default Section;

interface Entry {
  title: string;
  period?: string;
  location?: string;
  details: string;
}

interface SharedExperience {
  imageSrc: string;
  entries: Entry[];
}

type Experience = (SharedExperience & { company: string; event?: never }) | (SharedExperience & { event: string; company?: never });

interface Props {
  title: string;
  data: Experience[];
}
