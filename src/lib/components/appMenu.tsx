import { useEffect, useState, type FC } from "react";
import { Link } from "react-router-dom";
import { useAppContext } from "@/lib/context";
import { getToggledTheme } from "@/lib/helpers";
import { UserIcon } from "./icons";
import EventPicker from "./eventPicker";

const AppMenu: FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { event, theme, setTheme, username, isLoggedIn } = useAppContext();
  const nextTheme = getToggledTheme(theme);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (keyboardEvent: KeyboardEvent) => {
      if (keyboardEvent.key === "Escape") setIsOpen(false);
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  return (
    <>
      <button
        type="button"
        aria-label={isOpen ? "Close app menu" : "Open app menu"}
        aria-expanded={isOpen}
        aria-controls="app-menu-panel"
        onClick={() => setIsOpen((open) => !open)}
        className="inline-flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-xl border border-[#d8deeb] bg-white text-[#14213d] transition-colors hover:bg-[#eef2ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d96800] dark:border-[#353535] dark:bg-[#1a1a1a] dark:text-[#f5f5f5] dark:hover:bg-[#242424] dark:focus-visible:outline-[#ff9d2f]"
      >
        {isOpen ? (
          <span aria-hidden="true" className="text-2xl leading-none">
            ×
          </span>
        ) : (
          <>
            <span aria-hidden="true" className="h-0.5 w-5 rounded-full bg-current" />
            <span aria-hidden="true" className="h-0.5 w-5 rounded-full bg-current" />
            <span aria-hidden="true" className="h-0.5 w-5 rounded-full bg-current" />
          </>
        )}
      </button>

      <button
        type="button"
        aria-label="Close app menu"
        aria-hidden={!isOpen}
        inert={!isOpen}
        onClick={() => setIsOpen(false)}
        className={`fixed inset-0 z-50 cursor-default bg-black/55 backdrop-blur-[2px] transition-opacity duration-300 ${isOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />
      <aside
        id="app-menu-panel"
        aria-label="Event menu"
        aria-hidden={!isOpen}
        inert={!isOpen}
        className={`fixed inset-y-0 left-0 z-60 flex h-dvh w-80 max-w-[88vw] flex-col overflow-y-auto bg-linear-to-br from-slate-800 to-slate-950 px-5 py-6 text-white shadow-2xl transition-transform duration-300 ease-out sm:px-6 ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <header className="mb-5 border-b border-white/15 pb-4">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-xl font-black tracking-tight">UK Circus</h2>
            <button
              type="button"
              aria-label="Close app menu"
              onClick={() => setIsOpen(false)}
              className="rounded-lg px-2 py-1 text-2xl leading-none text-white/70 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffbd78]"
            >
              ×
            </button>
          </div>
          <Link
            to="/login"
            onClick={() => setIsOpen(false)}
            className="mt-3 flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-bold text-white/85 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffbd78]"
          >
            <UserIcon />
            {isLoggedIn && username ? username : "Log in"}
          </Link>
        </header>

        <section aria-labelledby="menu-events-title" className="flex-1">
          <h3 id="menu-events-title" className="mb-3 text-xs font-extrabold uppercase tracking-[0.18em] text-white/60">
            Events
          </h3>
          <EventPicker compact onSelect={() => setIsOpen(false)} />
        </section>

        <div className="mt-5 border-t border-white/15 pt-4">
          <button
            type="button"
            onClick={() => {
              setTheme(nextTheme);
              setIsOpen(false);
            }}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-bold text-white/85 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffbd78]"
          >
            <span aria-hidden="true" className="text-lg text-[#ffbd78]">
              {theme === "dark" ? "☀" : "☾"}
            </span>
            Switch to {nextTheme} mode
          </button>
        </div>
      </aside>
    </>
  );
};

export default AppMenu;
