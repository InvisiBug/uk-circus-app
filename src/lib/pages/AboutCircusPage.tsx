import type { FC } from "react";
import { experience, eventsExperience, propBadgeSection, circusExperienceImageSrc, circusExperienceSummary, education } from "@/data";
import { AboutMeCard, AssetImage, ExperienceDetails } from "@/lib/components";
import Badges from "../components/about/badges";
import Section from "@/lib/components/about/section";

const CircusPage: FC = () => {
  return (
    <section className="grid gap-4" aria-labelledby="about-title">
      <AboutMeCard imageSrc={circusExperienceImageSrc} blurb={circusExperienceSummary} />

      <div className="flex flex-col  md:flex-row gap-4">
        <div className="order-last flex min-w-0 flex-[6_1_0%] flex-col md:order-0">
          <Section title="Events Experience " data={eventsExperience} />
        </div>

        {/* Badges */}
        <div className="h-fit self-start rounded-2xl border border-(--line) bg-(--surface) p-5  grid gap-5 order-first min-w-0 flex-[3_1_0%] md:order-0">
          {propBadgeSection.map((section) => (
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
      </div>
    </section>
  );
};

export default CircusPage;
