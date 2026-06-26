import React, { createContext, useContext, useState, useMemo, useEffect } from "react";
import { useColorScheme } from "react-native";

export type Theme = "light" | "dark";

export interface ThemeColors {
  bg: string;
  card: string;
  text: string;
  subtext: string;
  primary: string;
  border: string;
  inputBg: string;
  tabBar: string;
}

const light: ThemeColors = {
  bg: "#F5F7FA",
  card: "#fff",
  text: "#0C2340",
  subtext: "#666",
  primary: "#0C2340",
  border: "#E0E0E0",
  inputBg: "#F8F9FA",
  tabBar: "#fff",
};

const dark: ThemeColors = {
  bg: "#0f172a",
  card: "#1e293b",
  text: "#f1f5f9",
  subtext: "#94a3b8",
  primary: "#818cf8",
  border: "#334155",
  inputBg: "#1e293b",
  tabBar: "#1e293b",
};

interface ThemeCtx {
  theme: Theme;
  colors: ThemeColors;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeCtx>({
  theme: "light",
  colors: light,
  toggleTheme: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const system = useColorScheme() ?? "light";
  const [theme, setTheme] = useState<Theme>(system);

  useEffect(() => { setTheme(system); }, [system]);

  const ctx = useMemo<ThemeCtx>(() => ({
    theme,
    colors: theme === "dark" ? dark : light,
    toggleTheme: () => setTheme((t) => (t === "light" ? "dark" : "light")),
  }), [theme]);

  return <ThemeContext.Provider value={ctx}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);
