import type { FC } from "react";
import { experience, workBadges, workExperienceImageSrc, workExperienceSummary, education } from "@/data";
import { AboutMeCard } from "@/lib/components";
import Badges from "../components/about/badges";
import Section from "@/lib/components/about/section";

const AboutPage: FC = () => {
  return (
    <section className="grid gap-4" aria-labelledby="about-title">
      <AboutMeCard imageSrc={workExperienceImageSrc} blurb={workExperienceSummary} />

      <div className="flex flex-col  md:flex-row gap-4">
        <div className="order-last flex min-w-0 flex-[6_1_0%] flex-col md:order-0">
          <Section title="Employment History" data={experience} />
          <Section title="Education & Training" data={education} />
        </div>

        <Badges badges={workBadges} />
      </div>
    </section>
  );
};

export default AboutPage;
