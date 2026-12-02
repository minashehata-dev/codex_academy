"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Search,
  X,
  Heart,
  Trash2,
  SearchX,
  ArrowUpDown,
  ChevronDown,
} from "lucide-react";
import { CourseItem } from "@/lib/types";
import { useAuth } from "@/context/AuthContext";
import { useI18n } from "@/context/LocaleContext";
import CourseCard from "./CourseCard";

const HISTORY_KEY = "codex_store_search_history";

type PriceFilter = "all" | "free" | "paid";
type SortKey = "default" | "views" | "price-asc" | "price-desc" | "name";

const PRICE_FILTERS: { key: PriceFilter; labelKey: string }[] = [
  { key: "all", labelKey: "catalog.filter.all" },
  { key: "free", labelKey: "catalog.filter.free" },
  { key: "paid", labelKey: "catalog.filter.paid" },
];

const SORT_OPTIONS: { key: SortKey; labelKey: string }[] = [
  { key: "default", labelKey: "catalog.sort.default" },
  { key: "views", labelKey: "catalog.sort.views" },
  { key: "price-asc", labelKey: "catalog.sort.priceAsc" },
  { key: "price-desc", labelKey: "catalog.sort.priceDesc" },
  { key: "name", labelKey: "catalog.sort.name" },
];

function isFreeCourse(course: CourseItem): boolean {
  const p = Number(course.price);
  return !course.price || course.price === "0" || course.price === "0.0" || p === 0;
}

export default function CoursesCatalogClient({
  initialCourses,
}: {
  initialCourses: CourseItem[];
}) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user, favoriteIds } = useAuth();
  const { t } = useI18n();

  const initialQ = searchParams.get("q") ?? "";
  const [query, setQuery] = useState(initialQ);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [priceFilter, setPriceFilter] = useState<PriceFilter>("all");
  const [sortKey, setSortKey] = useState<SortKey>("default");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setQuery(searchParams.get("q") ?? "");
  }, [searchParams]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(HISTORY_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setSearchHistory(parsed);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const saveQueryToHistory = (val: string) => {
    const trimmed = val.trim();
    if (!trimmed) return;
    const next = [trimmed, ...searchHistory.filter((item) => item !== trimmed)].slice(0, 5);
    setSearchHistory(next);
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const clearHistory = () => {
    setSearchHistory([]);
    try {
      localStorage.removeItem(HISTORY_KEY);
    } catch {
      // ignore
    }
  };

  const notify = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const handleToggleFavorites = () => {
    if (!user) {
      notify(t("catalog.loginToFav"));
      return;
    }
    setShowFavoritesOnly((prev) => !prev);
  };

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return initialCourses
      .filter((c) => c.name.toLowerCase().includes(q))
      .slice(0, 6);
  }, [initialCourses, query]);

  const goToQuery = (val: string) => {
    setShowSuggestions(false);
    if (val.trim()) {
      router.replace(`/courses?q=${encodeURIComponent(val.trim())}`);
    } else {
      router.replace("/courses");
    }
  };

  const filteredCourses = useMemo(() => {
    const searchLower = query.trim().toLowerCase();
    const list = initialCourses.filter((course) => {
      if (showFavoritesOnly && !favoriteIds.has(course.id) && !favoriteIds.has(course.docId)) {
        return false;
      }
      const free = isFreeCourse(course);
      if (priceFilter === "free" && !free) return false;
      if (priceFilter === "paid" && free) return false;
      if (!searchLower) return true;
      const name = course.name.toLowerCase();
      const desc = course.description.toLowerCase();
      const id = course.id.toLowerCase();
      return name.includes(searchLower) || desc.includes(searchLower) || id === searchLower;
    });

    const sorted = [...list];
    switch (sortKey) {
      case "views":
        sorted.sort((a, b) => (Number(b.value) || 0) - (Number(a.value) || 0));
        break;
      case "price-asc":
        sorted.sort((a, b) => (Number(a.price) || 0) - (Number(b.price) || 0));
        break;
      case "price-desc":
        sorted.sort((a, b) => (Number(b.price) || 0) - (Number(a.price) || 0));
        break;
      case "name":
        sorted.sort((a, b) => a.name.localeCompare(b.name, "ar"));
        break;
      default:
        break;
    }
    return sorted;
  }, [initialCourses, query, showFavoritesOnly, favoriteIds, priceFilter, sortKey]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveQueryToHistory(query);
    goToQuery(query);
  };

  return (
    <div className="relative w-full max-w-6xl mx-auto px-5 sm:px-8 py-12 lg:py-16 space-y-7">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-14 left-1/2 -translate-x-1/2 h-56 w-[36rem] max-w-full rounded-full bg-brand-gradient opacity-[0.24] blur-[100px]"
      />
      {toastMsg && (
        <div className="fixed bottom-5 left-5 z-50 bg-ink-800 border border-edge/[0.09] text-stone-100 text-sm px-4 py-3 rounded-xl shadow-soft">
          {toastMsg}
        </div>
      )}

      <div className="relative flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-gradient mb-1.5">
            {t("catalog.kicker")}
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-stone-50 tracking-tight">
            {showFavoritesOnly ? t("catalog.favoritesTitle") : t("catalog.title")}
          </h1>
          <p className="text-sm text-stone-500 mt-2">
            {t("catalog.count", { n: filteredCourses.length })}
          </p>
        </div>

        <button
          onClick={handleToggleFavorites}
          className={`inline-flex items-center gap-2 text-sm self-start sm:self-auto px-3.5 py-2 rounded-xl border transition-colors ${
            showFavoritesOnly
              ? "border-rose-400/40 bg-rose-400/10 text-rose-200"
              : "border-edge/[0.09] bg-edge/[0.03] text-stone-300 hover:bg-edge/[0.06]"
          }`}
        >
          <Heart className={`w-4 h-4 ${showFavoritesOnly ? "fill-rose-400 text-rose-400" : ""}`} />
          <span>{t("catalog.favorites")}</span>
        </button>
      </div>

      <div ref={searchRef} className="relative">
        <form onSubmit={handleSubmit} className="relative">
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setShowSuggestions(true);
            }}
            onFocus={() => setShowSuggestions(true)}
            placeholder={t("catalog.searchPlaceholder")}
            aria-label={t("catalog.searchAria")}
            autoComplete="off"
            className="w-full bg-ink-850/70 border border-edge/[0.08] rounded-xl ps-11 pe-11 py-3 text-sm text-stone-100 placeholder:text-stone-500 focus:outline-none focus:border-brand-500/60 transition-colors"
          />
          <Search className="w-4 h-4 text-stone-500 absolute start-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setShowSuggestions(false);
                router.replace("/courses");
              }}
              className="absolute end-3.5 top-1/2 -translate-y-1/2 text-stone-500 hover:text-stone-200 transition-colors"
              aria-label={t("catalog.clearSearch")}
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </form>

        {showSuggestions && suggestions.length > 0 && (
          <ul className="absolute z-30 mt-2 w-full rounded-xl border border-edge/[0.09] bg-ink-800/95 backdrop-blur-xl shadow-soft overflow-hidden divide-y divide-edge/[0.05]">
            {suggestions.map((course) => (
              <li key={course.docId}>
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => {
                    setQuery(course.name);
                    saveQueryToHistory(course.name);
                    goToQuery(course.name);
                  }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-start hover:bg-edge/[0.05] transition-colors"
                >
                  <Search className="w-3.5 h-3.5 text-stone-500 shrink-0" />
                  <span className="text-sm text-stone-200 truncate flex-1 text-start">
                    {course.name}
                  </span>
                  <span className="text-xs text-stone-500 shrink-0">
                    {isFreeCourse(course) ? t("common.free") : t("common.priceEgp", { price: course.price })}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* الفلترة والترتيب */}
      <div className="relative flex flex-wrap items-center gap-2.5">
        <div className="flex items-center gap-1 rounded-xl border border-edge/[0.08] bg-edge/[0.02] p-1">
          {PRICE_FILTERS.map((f) => (
            <button
              key={f.key}
              onClick={() => setPriceFilter(f.key)}
              className={`px-3.5 py-1.5 rounded-lg text-sm transition-colors ${
                priceFilter === f.key
                  ? "bg-brand-gradient-soft text-stone-50 ring-1 ring-brand-400/25"
                  : "text-stone-400 hover:text-stone-100"
              }`}
            >
              {t(f.labelKey)}
            </button>
          ))}
        </div>

        <div className="relative inline-flex items-center">
          <ArrowUpDown className="w-3.5 h-3.5 text-stone-500 absolute start-3 pointer-events-none" />
          <select
            value={sortKey}
            onChange={(e) => setSortKey(e.target.value as SortKey)}
            aria-label={t("catalog.sortAria")}
            className="appearance-none bg-ink-850/70 border border-edge/[0.08] rounded-xl ps-9 pe-9 py-2 text-sm text-stone-200 focus:outline-none focus:border-brand-500/60 transition-colors cursor-pointer"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.key} value={o.key} className="bg-ink-850">
                {t(o.labelKey)}
              </option>
            ))}
          </select>
          <ChevronDown className="w-3.5 h-3.5 text-stone-500 absolute end-3 pointer-events-none" />
        </div>
      </div>

      {/* Search History */}
      {searchHistory.length > 0 && (
        <div className="relative space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs text-stone-500">{t("catalog.history")}</span>
            <button
              onClick={clearHistory}
              className="inline-flex items-center gap-1 text-xs text-stone-500 hover:text-stone-300 transition-colors"
            >
              <Trash2 className="w-3 h-3" />
              <span>{t("catalog.clearHistory")}</span>
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {searchHistory.map((item) => (
              <button
                key={item}
                onClick={() => {
                  setQuery(item);
                  goToQuery(item);
                }}
                className="px-3 py-1.5 rounded-full border border-edge/[0.09] bg-edge/[0.02] text-xs text-stone-300 hover:border-brand-500/40 hover:text-stone-100 transition-colors"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Results Grid */}
      {filteredCourses.length === 0 ? (
        <div className="border border-edge/[0.07] bg-ink-850/50 rounded-2xl p-12 text-center space-y-2">
          <SearchX className="w-8 h-8 text-stone-600 mx-auto" />
          <p className="text-sm text-stone-200 pt-2">
            {showFavoritesOnly
              ? t("catalog.emptyFav")
              : t("catalog.emptySearch")}
          </p>
          <p className="text-sm text-stone-500">
            {t("catalog.emptyHint")}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredCourses.map((course) => (
            <CourseCard key={course.docId} course={course} onNotify={notify} />
          ))}
        </div>
      )}
    </div>
  );
}
