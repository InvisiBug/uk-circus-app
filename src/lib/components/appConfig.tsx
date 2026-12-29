import { useEffect, type FC, type PropsWithChildren } from "react";
import { useThemeContext } from "@/lib/context";
import { persistTheme } from "@/lib/helpers";

const AppConfig: FC<PropsWithChildren> = ({ children }) => {
  const { theme } = useThemeContext();

  useEffect(() => {
    persistTheme(theme);
  }, [theme]);

  return <>{children}</>;
};

export default AppConfig;
