"use client";
import { Switch } from "antd";
import { useContext } from "react";
import { AppContext } from "../providers/AppContextProvider";

export default function ThemeToggle() {
  const { theme, setTheme } = useContext(AppContext);

  return (
    <Switch
      checked={theme === "dark"}
      onChange={() => setTheme(theme === "light" ? "dark" : "light")}
      checkedChildren="Dark"
      unCheckedChildren="Light"
    />
  );
}
