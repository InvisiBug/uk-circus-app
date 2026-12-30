import type { FC } from "react";
import { Link } from "react-router-dom";

const NotFoundPage: FC = () => {
  return (
    <section className="mx-auto grid max-w-5xl gap-2 px-4 py-16 text-[#14213d] dark:text-[#f5f5f5] sm:px-8" aria-labelledby="not-found-title">
      <h1 id="not-found-title" className="text-3xl font-black">Page not found</h1>
      <p className="text-[#4f5d75] dark:text-[#bdbdbd]">The page you requested does not exist.</p>
      <Link to="/" className="font-bold text-[#d96800] no-underline transition hover:text-[#b45309] dark:text-[#ff9d2f] dark:hover:text-[#ffbd78]">
        Return to home
      </Link>
    </section>
  );
};

export default NotFoundPage;
