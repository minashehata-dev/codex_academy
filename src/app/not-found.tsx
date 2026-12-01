import React from "react";
import Link from "next/link";
import { Home, Compass, SearchX } from "lucide-react";

export default function NotFound() {
  return (
    <div className="relative w-full max-w-xl mx-auto px-5 py-24 sm:py-28 text-center space-y-7">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 h-56 w-56 rounded-full bg-brand-gradient opacity-[0.20] blur-[100px]"
      />

      <span className="relative inline-flex items-center justify-center w-16 h-16 rounded-2xl border-gradient shadow-glow-brand">
        <SearchX className="w-7 h-7 text-brand-300" />
      </span>

      <div className="relative space-y-2.5">
        <p className="text-5xl font-bold text-gradient tracking-tight">404</p>
        <h1 className="text-xl font-bold text-stone-50">الصفحة غير موجودة</h1>
        <p className="text-sm text-stone-500 leading-7 max-w-sm mx-auto">
          الرابط اللي فتحته مش متاح أو اتغيّر. ترجع للرئيسية أو تتصفّح الكورسات
          والمسارات.
        </p>
      </div>

      <div className="relative flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-brand-gradient text-white font-semibold text-sm hover:brightness-110 transition shadow-glow-brand"
        >
          <Home className="w-4 h-4" />
          الرئيسية
        </Link>
        <Link
          href="/courses"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border-gradient text-sm font-medium text-stone-100 hover:brightness-125 transition"
        >
          <Compass className="w-4 h-4" />
          تصفّح الكورسات
        </Link>
      </div>
    </div>
  );
}
