import { NavLink, useLocation } from "react-router-dom";
import { useAppContext } from "@/lib/context";
import { AdminIcon, FavouritesIcon, HomeIcon, InfoIcon, StoresIcon, WorkshopsIcon } from "./icons";

const links = [
  { to: "/home", label: "Home", end: true, icon: HomeIcon },
  { to: "/info", label: "Info", end: false, icon: InfoIcon },
  { to: "/workshops", label: "Workshops", end: false, icon: WorkshopsIcon },
  { to: "/favourites", label: "Favourites", end: false, icon: FavouritesIcon },
  { to: "/stores", label: "Stores", end: false, icon: StoresIcon },
  { to: "/admin", label: "Admin", end: true, icon: AdminIcon },
];

const NavigationBar = () => {
  const { user } = useAppContext();
  const { pathname } = useLocation();

  const visibleLinks = links.filter((link) => (link.to !== "/admin" || user?.isAdmin) && (pathname !== "/" || link.to === "/admin"));

  if (pathname === "/" && !user?.isAdmin) return null;

  return (
    <nav
      aria-label="Main navigation"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-surface/95 px-2 pb-[env(safe-area-inset-bottom)] shadow-navigation backdrop-blur dark:border-line dark:bg-surface/95 md:sticky md:top-0 md:bottom-auto md:border-t-0 md:border-b md:shadow-subtle"
    >
      <div className="mx-auto flex w-full max-w-6xl items-stretch justify-around gap-1 md:items-center md:justify-between md:px-6">
        <NavLink to="/" end className="hidden py-3 text-sm font-black uppercase tracking-[0.18em] text-ink hover:text-brand-hover dark:text-ink dark:hover:text-brand-highlight md:block">
          UK Circus
        </NavLink>

        <div className="flex w-full items-stretch justify-around gap-1 md:w-auto md:gap-2">
          {visibleLinks.map(({ to, label, end, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-xl px-2 py-2 text-center text-[0.65rem] font-extrabold transition-colors md:flex-none md:flex-row md:gap-2 md:px-4 md:py-3 md:text-sm ${isActive ? "text-brand-hover dark:text-brand-highlight" : "text-body hover:bg-surface-hover hover:text-ink dark:text-body dark:hover:bg-surface-hover dark:hover:text-ink"}`
              }
            >
              <Icon />

              <span>{label}</span>
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default NavigationBar;
