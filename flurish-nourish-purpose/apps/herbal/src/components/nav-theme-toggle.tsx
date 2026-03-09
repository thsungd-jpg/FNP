"use client";

import { useTheme } from "next-themes";
import { ThemeToggle } from "@fnp/ui";

export function NavThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  return (
    <ThemeToggle
      theme={resolvedTheme ?? theme}
      setTheme={setTheme}
    />
  );
}
