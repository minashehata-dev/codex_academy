"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Search, User, LogOut, Menu, X, Download } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { PLAY_STORE_URL } from "@/lib/auth-errors";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, profile, subscribedIds, signOut } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    setMobileMenuOpen(false);
    if (q) {
      router.push(`/courses?q=${encodeURIComponent(q)}`);
    } else {
      router.push("/courses");
    }
  };

  const navLinks = [
    { href: "/", label: "الرئيسية" },
    { href: "/courses", label: "الكورسات" },
    { href: "/tracks", label: "المسارات" },
    ...(user ? [{ href: "/my-courses", label: `كورساتي (${subscribedIds.size})` }] : []),
  ];

  return (
    <header className="sticky top-0 z-40 bg-ink-900/80 backdrop-blur-xl">
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-px bg-hairline-gradient opacity-80"
      />
      <div className="w-full max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between h-16 gap-6">
          <Link href="/" className="group flex items-center gap-2.5 shrink-0">
            <span className="flex flex-col leading-none">
              <span className="font-bold text-gradient text-[15px] tracking-tight">
                Codex Academy
              </span>
              <span className="text-[10px] text-stone-500 mt-0.5">متجر الكورسات</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`inline-flex items-center justify-center px-3 py-2 rounded-lg text-sm leading-none transition-colors ${
                    isActive
                      ? "text-stone-50 bg-brand-gradient-soft ring-1 ring-brand-400/25"
                      : "text-stone-400 hover:text-stone-100 hover:bg-white/[0.04]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <form
            onSubmit={handleSearchSubmit}
            className="hidden lg:flex items-center flex-1 max-w-xs relative"
          >
            <Search className="w-4 h-4 text-stone-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث عن كورس أو تقنية"
              aria-label="البحث في الكورسات"
              className="w-full h-10 bg-ink-800/60 border border-white/[0.07] rounded-lg pr-9 pl-3 text-sm leading-none text-stone-100 placeholder:text-stone-500 focus:outline-none focus:border-brand-500/60 focus:bg-ink-800 transition-colors"
            />
          </form>

          <div className="hidden md:flex items-center gap-3 shrink-0">
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-lg border border-brand-400/30 bg-brand-gradient-soft px-3.5 py-2 text-sm font-medium leading-none text-stone-100 shadow-soft transition-all hover:border-brand-400/60 hover:brightness-110"
            >
              <Download className="w-4 h-4 text-brand-200 transition-transform group-hover:scale-110" />
              تحميل المنصة
            </a>

            {user ? (
              <div className="flex items-center gap-2 pr-3 border-r border-white/[0.08]">
                <Link
                  href="/my-courses"
                  className="flex items-center gap-2 text-sm text-stone-200 hover:text-white transition-colors"
                >
                  {profile?.photoURL ? (
                    <img
                      src={profile.photoURL}
                      alt={profile.displayName}
                      className="w-7 h-7 rounded-full object-cover ring-1 ring-white/10"
                    />
                  ) : (
                    <span className="w-7 h-7 rounded-full bg-ink-700 flex items-center justify-center">
                      <User className="w-4 h-4 text-stone-300" />
                    </span>
                  )}
                  <span className="max-w-[120px] truncate">
                    {profile?.displayName || "حسابي"}
                  </span>
                </Link>
                <button
                  onClick={() => signOut()}
                  className="p-2 rounded-lg text-stone-500 hover:text-stone-100 hover:bg-white/[0.05] transition-colors"
                  title="تسجيل الخروج"
                  aria-label="تسجيل الخروج"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  href="/login"
                  className="inline-flex items-center justify-center px-3 py-2 rounded-lg text-sm leading-none text-stone-300 hover:text-white hover:bg-white/[0.05] transition-colors"
                >
                  دخول
                </Link>
                <Link
                  href="/signup"
                  className="inline-flex items-center justify-center px-3.5 py-2 rounded-lg text-sm font-semibold leading-none bg-brand-gradient text-white hover:brightness-110 transition shadow-glow-brand"
                >
                  حساب جديد
                </Link>
              </div>
            )}
          </div>

          <button
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="md:hidden p-2 rounded-lg text-stone-200 hover:bg-white/[0.06] transition-colors"
            aria-label="القائمة"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/[0.06] bg-ink-900/95 backdrop-blur-xl px-5 py-4 space-y-4">
          <form onSubmit={handleSearchSubmit} className="relative">
            <Search className="w-4 h-4 text-stone-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث عن كورس أو تقنية"
              aria-label="البحث في الكورسات"
              className="w-full bg-ink-800/60 border border-white/[0.07] rounded-lg pr-9 pl-3 py-2.5 text-sm leading-none text-stone-100 placeholder:text-stone-500 focus:outline-none focus:border-brand-500/60"
            />
          </form>

          <div className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`inline-flex items-center justify-center px-3 py-2.5 rounded-lg text-sm leading-none transition-colors ${
                    isActive
                      ? "text-stone-50 bg-brand-gradient-soft ring-1 ring-brand-400/25"
                      : "text-stone-300 hover:bg-white/[0.04]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="pt-3 border-t border-white/[0.06] flex items-center gap-2">
            {user ? (
              <>
                <Link
                  href="/my-courses"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex items-center justify-center px-3 py-2 rounded-lg text-sm text-stone-200 hover:bg-white/[0.05] transition-colors"
                >
                  {profile?.displayName || "حسابي"}
                </Link>
                <button
                  onClick={() => {
                    signOut();
                    setMobileMenuOpen(false);
                  }}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-sm text-stone-400 hover:text-stone-100 hover:bg-white/[0.05] transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  خروج
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex items-center justify-center px-3 py-2 rounded-lg text-sm text-stone-300 hover:bg-white/[0.05] transition-colors"
                >
                  تسجيل الدخول
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex items-center justify-center px-3.5 py-2 rounded-lg bg-brand-gradient text-white font-semibold text-sm"
                >
                  إنشاء حساب
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
