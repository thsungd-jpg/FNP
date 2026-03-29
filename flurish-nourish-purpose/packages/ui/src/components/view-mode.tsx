"use client";

import * as React from "react";
import { cn } from "../index";

export type ViewMode = "simple" | "advanced";

type ViewModeContextValue = {
  mode: ViewMode;
  hydrated: boolean;
  setMode: (mode: ViewMode) => void;
  toggleMode: () => void;
};

const ViewModeContext = React.createContext<ViewModeContextValue | null>(null);

export function ViewModeProvider({
  edition,
  children,
}: {
  edition: string;
  children: React.ReactNode;
}) {
  const storageKey = `fnp-view-mode-${edition}`;
  const [mode, setMode] = React.useState<ViewMode>("simple");
  const [hydrated, setHydrated] = React.useState(false);

  React.useEffect(() => {
    try {
      const storedMode = window.localStorage.getItem(storageKey);
      if (storedMode === "simple" || storedMode === "advanced") {
        setMode(storedMode);
      }
    } finally {
      setHydrated(true);
    }
  }, [storageKey]);

  React.useEffect(() => {
    if (!hydrated) {
      return;
    }

    window.localStorage.setItem(storageKey, mode);
  }, [hydrated, mode, storageKey]);

  const toggleMode = React.useCallback(() => {
    setMode((currentMode) =>
      currentMode === "simple" ? "advanced" : "simple"
    );
  }, []);

  const value = React.useMemo(
    () => ({ mode, hydrated, setMode, toggleMode }),
    [hydrated, mode, toggleMode]
  );

  return (
    <ViewModeContext.Provider value={value}>{children}</ViewModeContext.Provider>
  );
}

export function useViewMode() {
  return (
    React.useContext(ViewModeContext) ?? {
      mode: "simple" as ViewMode,
      hydrated: false,
      setMode: () => undefined,
      toggleMode: () => undefined,
    }
  );
}

export function ViewModeToggle({ className }: { className?: string }) {
  const { mode, hydrated, toggleMode } = useViewMode();
  const isAdvancedMode = mode === "advanced";

  return (
    <button
      type="button"
      onClick={toggleMode}
      aria-pressed={isAdvancedMode}
      aria-label={`Switch to ${isAdvancedMode ? "simple" : "advanced"} mode`}
      className={cn(
        "inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors",
        isAdvancedMode
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border text-muted-foreground hover:text-foreground",
        className
      )}
    >
      <span className="hidden sm:inline">View</span>
      <span>{hydrated ? (isAdvancedMode ? "Advanced" : "Simple") : "Simple"}</span>
    </button>
  );
}