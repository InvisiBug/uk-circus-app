import { useEffect, type FC, type PropsWithChildren } from "react";
import { useAppContext } from "@/lib/context";
import { persistTheme } from "@/lib/helpers";

const ThemePersister: FC<PropsWithChildren> = ({ children }) => {
  const { theme } = useAppContext();

  useEffect(() => {
    persistTheme(theme);

    const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (themeColor) themeColor.content = theme === "dark" ? "#171717" : "#f8fafc";
  }, [theme]);

  return <>{children}</>;
};

export default ThemePersister;
