"use client";

import { useCallback, useEffect, useState } from "react";
import { DEFAULT_THEME_CONFIG } from "@/data/mockTheme";
import { SectionKey, ThemeConfig } from "@/types/theme";

const STORAGE_KEY = "qubegrid_theme_config_v1";
const MAX_HISTORY = 30;

export function useThemeEditor() {
  const [theme, setTheme] = useState<ThemeConfig>(DEFAULT_THEME_CONFIG);
  const [history, setHistory] = useState<ThemeConfig[]>([DEFAULT_THEME_CONFIG]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ThemeConfig;
        setTheme(parsed);
        setHistory([parsed]);
        setHistoryIndex(0);
      }
    } catch {
      // Ignore malformed localStorage data
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(theme));
    } catch {
      // Ignore storage quota errors
    }
  }, [theme, hydrated]);

  const commitChange = useCallback(
    (nextTheme: ThemeConfig) => {
      setTheme(nextTheme);
      setHistory((prev) => {
        const sliced = prev.slice(0, historyIndex + 1);
        const updated = [...sliced, nextTheme].slice(-MAX_HISTORY);
        setHistoryIndex(updated.length - 1);
        return updated;
      });
    },
    [historyIndex]
  );

  const updateSection = useCallback(
    <K extends keyof Omit<ThemeConfig, "sectionOrder">>(
      section: K,
      patch: Partial<ThemeConfig[K]>
    ) => {
      commitChange({
        ...theme,
        [section]: {
          ...theme[section],
          ...patch,
        },
      });
    },
    [theme, commitChange]
  );

  const reorderSections = useCallback(
    (newOrder: SectionKey[]) => {
      commitChange({
        ...theme,
        sectionOrder: newOrder,
      });
    },
    [theme, commitChange]
  );

  const undo = useCallback(() => {
    if (historyIndex <= 0) return;
    const nextIndex = historyIndex - 1;
    setHistoryIndex(nextIndex);
    setTheme(history[nextIndex]);
  }, [history, historyIndex]);

  const redo = useCallback(() => {
    if (historyIndex >= history.length - 1) return;
    const nextIndex = historyIndex + 1;
    setHistoryIndex(nextIndex);
    setTheme(history[nextIndex]);
  }, [history, historyIndex]);

  const resetTheme = useCallback(() => {
    commitChange(DEFAULT_THEME_CONFIG);
  }, [commitChange]);

  return {
    theme,
    updateSection,
    reorderSections,
    undo,
    redo,
    resetTheme,
    canUndo: historyIndex > 0,
    canRedo: historyIndex < history.length - 1,
    hydrated,
  };
}
