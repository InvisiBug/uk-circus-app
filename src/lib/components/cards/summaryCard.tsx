import type { ReactNode } from "react";

type SummaryCardProps = {
  title: string;
  value: ReactNode;
  description?: ReactNode;
  href?: string;
};

const SummaryCard = ({ title, value, description, href }: SummaryCardProps) => {
  const card = (
    <article className="h-full w-full rounded-2xl border border-line bg-surface/70 p-5 dark:border-line dark:bg-surface/70">
      <h2 className="text-sm font-extrabold uppercase tracking-wide text-body dark:text-body">{title}</h2>
      <p className="mt-2 text-xl font-extrabold text-ink dark:text-ink">{value}</p>
      <p className="mt-1 text-sm text-body dark:text-body">{description}</p>
    </article>
  );

  if (!href) return card;

  const isExternal = /^https?:\/\//.test(href);

  return (
    <a href={href} target={isExternal ? "_blank" : undefined} rel={isExternal ? "noreferrer" : undefined} className="block h-full w-full rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand">
      {card}
    </a>
  );
};

export default SummaryCard;
