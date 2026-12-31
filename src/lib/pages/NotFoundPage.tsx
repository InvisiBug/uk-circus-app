import type { FC } from "react";
import { Link } from "react-router-dom";

const NotFoundPage: FC = () => {
  return (
    <section className="mx-auto grid max-w-5xl gap-2 px-4 py-16 text-ink dark:text-ink sm:px-8" aria-labelledby="not-found-title">
      <h1 id="not-found-title" className="text-3xl font-black">Page not found</h1>
      <p className="text-body dark:text-body">The page you requested does not exist.</p>
      <Link to="/" className="font-bold text-brand no-underline transition hover:text-brand-hover dark:text-brand dark:hover:text-brand-highlight">
        Return to home
      </Link>
    </section>
  );
};

export default NotFoundPage;
