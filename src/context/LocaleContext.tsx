"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import {
  defaultLocale,
  localeDir,
  normalizeLocale,
  translate,
  type Locale,
} from "@/lib/i18n";

interface LocaleContextValue {
  locale: Locale;
  dir: "rtl" | "ltr";
  t: (key: string, vars?: Record<string, string | number>) => string;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
}

const LocaleContext = createContext<LocaleContextValue>({
  locale: defaultLocale,
  dir: localeDir(defaultLocale),
  t: (key) => translate(defaultLocale, key),
  setLocale: () => {},
  toggleLocale: () => {},
});

const STORAGE_KEY = "locale";

function applyToDocument(locale: Locale) {
  const el = document.documentElement;
  el.lang = locale;
  el.dir = localeDir(locale);
}

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(defaultLocale);

  useEffect(() => {
    let initial: Locale = defaultLocale;
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) initial = normalizeLocale(stored);
    } catch {
      /* تجاهل أي خطأ في التخزين */
    }
    setLocaleState(initial);
    applyToDocument(initial);
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* تجاهل */
    }
    applyToDocument(next);
  }, []);

  const toggleLocale = useCallback(() => {
    setLocaleState((prev) => {
      const next: Locale = prev === "ar" ? "en" : "ar";
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        /* تجاهل */
      }
      applyToDocument(next);
      return next;
    });
  }, []);

  const t = useCallback(
    (key: string, vars?: Record<string, string | number>) =>
      translate(locale, key, vars),
    [locale]
  );

  return (
    <LocaleContext.Provider
      value={{ locale, dir: localeDir(locale), t, setLocale, toggleLocale }}
    >
      {children}
    </LocaleContext.Provider>
  );
}

export function useI18n() {
  return useContext(LocaleContext);
}

/**
 * مكوّن نصّي للاستخدام داخل مكوّنات السيرفر (Server Components).
 */
export function T({
  k,
  vars,
}: {
  k: string;
  vars?: Record<string, string | number>;
}) {
  const { t } = useI18n();
  return <>{t(k, vars)}</>;
}
