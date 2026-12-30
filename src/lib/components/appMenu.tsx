import { useState, type FC } from "react";
import { useAppContext } from "@/lib/context";
import { getToggledTheme } from "@/lib/helpers";
import EventPicker from "./eventPicker";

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
        className="inline-flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-xl border border-[#d8deeb] bg-white text-[#14213d] transition-colors hover:bg-[#eef2ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d96800] dark:border-[#353535] dark:bg-[#1a1a1a] dark:text-[#f5f5f5] dark:hover:bg-[#242424] dark:focus-visible:outline-[#ff9d2f]"
      >
        <span aria-hidden="true" className="h-0.5 w-5 rounded-full bg-current" />
        <span aria-hidden="true" className="h-0.5 w-5 rounded-full bg-current" />
        <span aria-hidden="true" className="h-0.5 w-5 rounded-full bg-current" />
      </button>

      <div id="app-menu-panel" hidden={!isOpen} className="absolute right-0 top-13 z-50 w-80 max-w-[calc(100vw-2rem)] rounded-2xl border border-[#d8deeb] bg-white p-2 text-[#14213d] shadow-xl dark:border-[#353535] dark:bg-[#1a1a1a] dark:text-[#f5f5f5]">
        <p className="px-3 pb-1 pt-2 text-[0.65rem] font-extrabold uppercase tracking-[0.16em] text-[#4f5d75] dark:text-[#bdbdbd]">Switch event</p>
        <EventPicker compact onSelect={() => setIsOpen(false)} />
        <div className="my-2 border-t border-[#d8deeb] dark:border-[#353535]" />
        <button
          type="button"
          onClick={() => {
            setTheme(nextTheme);
            setIsOpen(false);
          }}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-bold transition-colors hover:bg-[#eef2ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d96800] dark:hover:bg-[#242424] dark:focus-visible:outline-[#ff9d2f]"
        >
          <span aria-hidden="true" className="text-lg text-[#d96800] dark:text-[#ff9d2f]">
            {theme === "dark" ? "☀" : "☾"}
          </span>
          Switch to {nextTheme} mode
        </button>
      </div>
    </div>
  );
};

export default AppMenu;
