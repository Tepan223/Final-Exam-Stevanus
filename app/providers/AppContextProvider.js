"use client";
import { createContext, useState } from "react";
import { ConfigProvider, theme } from "antd";

export const AppContext = createContext();

export default function AppContextProvider({ children }) {
  const [themeMode, setThemeMode] = useState("light");

  const isDark = themeMode === "dark";

  return (
    <AppContext.Provider value={{ theme: themeMode, setTheme: setThemeMode }}>
      <ConfigProvider
        theme={{
          algorithm: isDark ? theme.darkAlgorithm : theme.defaultAlgorithm,
        }}
      >
        {children}
      </ConfigProvider>
    </AppContext.Provider>
  );
}
