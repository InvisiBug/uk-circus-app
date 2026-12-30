import type { ReactNode } from "react";
import { NavLink } from "react-router-dom";

const links = [
  {
    to: "/home",
    label: "Home",
    end: true,
    icon: (
      <>
        <path d="m3 10 9-7 9 7" />
        <path d="M5 9v11h14V9M9 20v-7h6v7" />
      </>
    ),
  },
  {
    to: "/info",
    label: "Info",
    end: false,
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 11v5m0-8h.01" />
      </>
    ),
  },
  {
    to: "/workshops",
    label: "Workshops",
    end: false,
    icon: (
      <>
        <path d="M4 19 20 5M6 5l12 14" />
        <circle cx="4.5" cy="19.5" r="2" />
        <circle cx="19.5" cy="4.5" r="2" />
      </>
    ),
  },
  {
    to: "/stores",
    label: "Stores",
    end: false,
    icon: (
      <>
        <path d="M4 10h16l-1-6H5zM5 10v10h14V10" />
        <path d="M9 20v-6h6v6M4 10c0 2 3 2 3 0 0 2 3 2 3 0 0 2 3 2 3 0 0 2 3 2 3 0" />
      </>
    ),
  },
  {
    to: "/admin/events",
    label: "Events",
    end: true,
    icon: (
      <>
        <path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z" />
        <path d="m19.4 15 .1.1a1.8 1.8 0 1 1-2.5 2.5l-.1-.1a1.8 1.8 0 0 0-3.1 1.3v.2a1.8 1.8 0 1 1-3.6 0v-.2a1.8 1.8 0 0 0-3.1-1.3l-.1.1a1.8 1.8 0 1 1-2.5-2.5l.1-.1a1.8 1.8 0 0 0-1.3-3.1h-.2a1.8 1.8 0 1 1 0-3.6h.2a1.8 1.8 0 0 0 1.3-3.1l-.1-.1a1.8 1.8 0 1 1 2.5-2.5l.1.1a1.8 1.8 0 0 0 3.1-1.3v-.2a1.8 1.8 0 1 1 3.6 0v.2a1.8 1.8 0 0 0 3.1 1.3l.1-.1a1.8 1.8 0 1 1 2.5 2.5l-.1.1a1.8 1.8 0 0 0 1.3 3.1h.2a1.8 1.8 0 1 1 0 3.6h-.2a1.8 1.8 0 0 0-1.3 3.1Z" />
      </>
    ),
  },
  {
    to: "/admin/workshops",
    label: "Edit workshops",
    end: false,
    icon: (
      <>
        <rect x="3" y="4" width="18" height="17" rx="2" />
        <path d="M8 2v4m8-4v4M3 9h18m-13 4h3m-3 4h3m4-4h3m-3 4h3" />
      </>
    ),
  },
];

const icons: Record<string, ReactNode> = Object.fromEntries(links.map(({ label, icon }) => [label, icon]));

const NavigationBar = () => (
  <nav
    aria-label="Main navigation"
    className="fixed inset-x-0 bottom-0 z-50 border-t border-[#d8deeb] bg-white/95 px-2 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_rgba(20,33,61,0.08)] backdrop-blur dark:border-[#353535] dark:bg-[#1a1a1a]/95 md:sticky md:top-0 md:bottom-auto md:border-t-0 md:border-b md:shadow-sm"
  >
    <div className="mx-auto flex w-full max-w-6xl items-stretch justify-around gap-1 md:items-center md:justify-between md:px-6">
      <span className="hidden py-3 text-sm font-black uppercase tracking-[0.18em] text-[#14213d] dark:text-[#f5f5f5] md:block">Event guide</span>
      <div className="flex w-full items-stretch justify-around gap-1 md:w-auto md:gap-2">
        {links.map(({ to, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-xl px-2 py-2 text-center text-[0.65rem] font-extrabold transition-colors md:flex-none md:flex-row md:gap-2 md:px-4 md:py-3 md:text-sm ${isActive ? "text-[#b45309] dark:text-[#ffbd78]" : "text-[#4f5d75] hover:bg-[#eef2ff] hover:text-[#14213d] dark:text-[#bdbdbd] dark:hover:bg-[#242424] dark:hover:text-[#f5f5f5]"}`
            }
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 md:h-4.5 md:w-4.5">
              {icons[label]}
            </svg>
            <span>{label}</span>
          </NavLink>
        ))}
      </div>
    </div>
  </nav>
);

export default NavigationBar;
