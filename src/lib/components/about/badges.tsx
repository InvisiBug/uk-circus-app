import type { FC } from "react";
import AssetImage from "../assetImage";

const Badges: FC<Props> = ({ badges }) => (
  <div className="h-fit self-start rounded-2xl border border-(--line) bg-(--surface) p-5  grid gap-5 order-first min-w-0 flex-[3_1_0%] md:order-0">
    {badges.map((section) => (
      <div key={section.title}>
        <h3 className="m-0 mb-2 text-center text-lg text-(--text) font-bold">{section.title}</h3>

        <div className="flex flex-wrap justify-evenly gap-1">
          {section.badges.map((badge) => (
            <AssetImage key={`${section.title}-${badge.label}`} imagePath={badge.src} alt={`${badge.label} badge`} className="min-h-5 " loading="lazy" />
          ))}
        </div>
      </div>
    ))}
  </div>
);

export default Badges;

interface Props {
  badges: {
    title: string;
    badges: {
      label: string;
      src: string;
    }[];
  }[];
}
