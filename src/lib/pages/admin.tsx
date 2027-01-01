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
      <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand dark:text-brand">Manage the event guide</p>
      <h1 id="admin-home-title" className="mt-2 text-4xl font-black tracking-tight text-ink dark:text-ink">Admin</h1>
      <p className="mt-3 max-w-2xl leading-7 text-body dark:text-body">Choose what you’d like to manage.</p>
    </header>

    <div className="grid gap-5 sm:grid-cols-2">
      {adminSections.map(({ to, title, description }) => (
        <Link
          key={to}
          to={to}
          className="group rounded-2xl border border-line bg-surface/80 p-6 transition hover:border-brand hover:bg-surface-hover/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand dark:border-line dark:bg-surface/80 dark:hover:border-brand dark:hover:bg-surface-hover dark:focus-visible:outline-brand"
        >
          <h2 className="text-xl font-extrabold text-ink group-hover:text-brand-hover dark:text-ink dark:group-hover:text-brand-highlight">{title}</h2>
          <p className="mt-2 leading-6 text-body dark:text-body">{description}</p>
          <span className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-brand-hover dark:text-brand-highlight">
            Open {title.toLowerCase()} admin <span aria-hidden="true">→</span>
          </span>
        </Link>
      ))}
    </div>
  </section>
);

export default AdminHomePage;
