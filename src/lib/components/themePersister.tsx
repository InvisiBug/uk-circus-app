import { useEffect, type FC, type PropsWithChildren } from "react";
import { useAppContext } from "@/lib/context";
import { persistTheme } from "@/lib/helpers";

const ThemePersister: FC<PropsWithChildren> = ({ children }) => {
  const { theme } = useAppContext();

  useEffect(() => {
    persistTheme(theme);

    let themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (!themeColor) {
      themeColor = document.createElement("meta");
      themeColor.name = "theme-color";
      document.head.append(themeColor);
    }
    themeColor.content = getComputedStyle(document.documentElement).getPropertyValue("--browser-theme-color").trim();
  }, [theme]);

  return <>{children}</>;
};

export default ThemePersister;
