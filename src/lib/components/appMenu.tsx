import { useState, type FC } from "react";
import { useAppContext } from "@/lib/context";
import { getToggledTheme } from "@/lib/helpers";

const AppMenu: FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, setTheme } = useAppContext();
  const nextTheme = getToggledTheme(theme);

  return (
    <div className="relative z-20">
      <button
        type="button"
        aria-label={isOpen ? "Close app menu" : "Open app menu"}
        aria-expanded={isOpen}
        aria-controls="app-menu-panel"
        onClick={() => setIsOpen((open) => !open)}
        className="theme-toggle inline-flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-xl border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        <span aria-hidden="true" className="h-0.5 w-5 rounded-full bg-current" />
        <span aria-hidden="true" className="h-0.5 w-5 rounded-full bg-current" />
        <span aria-hidden="true" className="h-0.5 w-5 rounded-full bg-current" />
      </button>

      <div id="app-menu-panel" hidden={!isOpen} className="theme-surface theme-border absolute right-0 top-13 min-w-52 rounded-2xl border p-2 shadow-xl">
        <button
          type="button"
          onClick={() => {
            setTheme(nextTheme);
            setIsOpen(false);
          }}
          className="theme-text theme-hover-soft flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          <span aria-hidden="true" className="theme-accent-text text-lg">
            {theme === "dark" ? "☀" : "☾"}
          </span>
          Switch to {nextTheme} mode
        </button>
      </div>
    </div>
  );
};

export default AppMenu;
