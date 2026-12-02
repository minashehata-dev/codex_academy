"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const STORAGE_KEY = "codex_compare_ids";
export const COMPARE_MAX = 3;

type ToggleResult = "added" | "removed" | "full";

interface CompareContextValue {
  ids: string[];
  ready: boolean;
  isFull: boolean;
  has: (id: string) => boolean;
  toggle: (id: string) => ToggleResult;
  remove: (id: string) => void;
  clear: () => void;
}

const CompareContext = createContext<CompareContextValue | null>(null);

export function CompareProvider({ children }: { children: React.ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setIds(
            parsed
              .filter((x): x is string => typeof x === "string")
              .slice(0, COMPARE_MAX)
          );
        }
      }
    } catch {
      // ignore storage errors
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    } catch {
      // ignore storage errors
    }
  }, [ids, ready]);

  const has = useCallback((id: string) => ids.includes(id), [ids]);

  const toggle = useCallback(
    (id: string): ToggleResult => {
      if (ids.includes(id)) {
        setIds((prev) => prev.filter((x) => x !== id));
        return "removed";
      }
      if (ids.length >= COMPARE_MAX) return "full";
      setIds((prev) => [...prev, id]);
      return "added";
    },
    [ids]
  );

  const remove = useCallback((id: string) => {
    setIds((prev) => prev.filter((x) => x !== id));
  }, []);

  const clear = useCallback(() => setIds([]), []);

  const value = useMemo(
    () => ({
      ids,
      ready,
      isFull: ids.length >= COMPARE_MAX,
      has,
      toggle,
      remove,
      clear,
    }),
    [ids, ready, has, toggle, remove, clear]
  );

  return (
    <CompareContext.Provider value={value}>{children}</CompareContext.Provider>
  );
}

export function useCompare() {
  const ctx = useContext(CompareContext);
  if (!ctx) {
    throw new Error("useCompare must be used within CompareProvider");
  }
  return ctx;
}
