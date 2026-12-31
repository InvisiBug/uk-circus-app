import { NavLink, useLocation } from "react-router-dom";
import { useAppContext } from "@/lib/context";
import { AdminIcon, HomeIcon, InfoIcon, StoresIcon, WorkshopsIcon } from "./icons";

const links = [
  { to: "/home", label: "Home", end: true, icon: HomeIcon },
  { to: "/info", label: "Info", end: false, icon: InfoIcon },
  { to: "/workshops", label: "Workshops", end: false, icon: WorkshopsIcon },
  { to: "/stores", label: "Stores", end: false, icon: StoresIcon },
  { to: "/admin", label: "Admin", end: true, icon: AdminIcon },
];

const NavigationBar = () => {
  const { isAdmin } = useAppContext();
  const { pathname } = useLocation();

  const visibleLinks = links.filter((link) => link.to !== "/admin" || isAdmin);

  if (pathname === "/") return null;

  return (
    <nav
      aria-label="Main navigation"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-[#d8deeb] bg-white/95 px-2 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_rgba(20,33,61,0.08)] backdrop-blur dark:border-[#353535] dark:bg-[#1a1a1a]/95 md:sticky md:top-0 md:bottom-auto md:border-t-0 md:border-b md:shadow-sm"
    >
      <div className="mx-auto flex w-full max-w-6xl items-stretch justify-around gap-1 md:items-center md:justify-between md:px-6">
        <NavLink to="/" end className="hidden py-3 text-sm font-black uppercase tracking-[0.18em] text-[#14213d] hover:text-[#b45309] dark:text-[#f5f5f5] dark:hover:text-[#ffbd78] md:block">
          UK Circus
        </NavLink>
        <div className="flex w-full items-stretch justify-around gap-1 md:w-auto md:gap-2">
          {visibleLinks.map(({ to, label, end, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-xl px-2 py-2 text-center text-[0.65rem] font-extrabold transition-colors md:flex-none md:flex-row md:gap-2 md:px-4 md:py-3 md:text-sm ${isActive ? "text-[#b45309] dark:text-[#ffbd78]" : "text-[#4f5d75] hover:bg-[#eef2ff] hover:text-[#14213d] dark:text-[#bdbdbd] dark:hover:bg-[#242424] dark:hover:text-[#f5f5f5]"}`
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
