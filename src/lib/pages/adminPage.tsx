import { Link } from "react-router-dom";

const adminSections = [
  {
    to: "/admin/events",
    title: "Events",
    description: "Create and update events, dates, and event details.",
  },
  {
    to: "/admin/workshops",
    title: "Workshops",
    description: "Add and manage workshops for your events.",
  },
  {
    to: "/admin/users",
    title: "Users",
    description: "View registered users and manage admin access.",
  },
  {
    to: "/admin/messages",
    title: "Messages",
    description: "Write and save messages for the selected event.",
  },
];

const AdminHomePage = () => (
  <section className="mx-auto max-w-5xl px-4 py-10 sm:px-8 sm:py-14" aria-labelledby="admin-home-title">
    <header className="mb-8">
      <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#d96800] dark:text-[#ff9d2f]">Manage the event guide</p>
      <h1 id="admin-home-title" className="mt-2 text-4xl font-black tracking-tight text-[#14213d] dark:text-[#f5f5f5]">Admin</h1>
      <p className="mt-3 max-w-2xl leading-7 text-[#4f5d75] dark:text-[#bdbdbd]">Choose what you’d like to manage.</p>
    </header>

    <div className="grid gap-5 sm:grid-cols-2">
      {adminSections.map(({ to, title, description }) => (
        <Link
          key={to}
          to={to}
          className="group rounded-2xl border border-[#d8deeb] bg-white/80 p-6 transition hover:border-[#d96800] hover:bg-[#eef2ff]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d96800] dark:border-[#353535] dark:bg-[#1a1a1a]/80 dark:hover:border-[#ff9d2f] dark:hover:bg-[#242424] dark:focus-visible:outline-[#ff9d2f]"
        >
          <h2 className="text-xl font-extrabold text-[#14213d] group-hover:text-[#b45309] dark:text-[#f5f5f5] dark:group-hover:text-[#ffbd78]">{title}</h2>
          <p className="mt-2 leading-6 text-[#4f5d75] dark:text-[#bdbdbd]">{description}</p>
          <span className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-[#b45309] dark:text-[#ffbd78]">
            Open {title.toLowerCase()} admin <span aria-hidden="true">→</span>
          </span>
        </Link>
      ))}
    </div>
  </section>
);

export default AdminHomePage;
