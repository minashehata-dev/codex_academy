"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import { CourseItem } from "@/lib/types";
import { useAuth } from "@/context/AuthContext";
import { PLAY_STORE_URL } from "@/lib/auth-errors";
import CourseCard from "./CourseCard";

export default function MyCoursesClient({
  allCourses,
}: {
  allCourses: CourseItem[];
}) {
  const { user, profile, subscribedIds, favoriteIds, loading } = useAuth();

  const subscribedCourses = useMemo(
    () =>
      allCourses.filter(
        (c) => subscribedIds.has(c.id) || subscribedIds.has(c.docId)
      ),
    [allCourses, subscribedIds]
  );

  const favoriteCourses = useMemo(
    () =>
      allCourses.filter(
        (c) => favoriteIds.has(c.id) || favoriteIds.has(c.docId)
      ),
    [allCourses, favoriteIds]
  );

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-5 py-20 text-center text-sm text-stone-500">
        جاري تحميل الحساب...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-sm mx-auto px-5 py-20 space-y-5 text-center">
        <h1 className="text-xl font-bold text-stone-50">
          سجّل الدخول لعرض اشتراكاتك
        </h1>
        <p className="text-sm text-stone-500 leading-6">
          نفس حساب التطبيق. من هنا تشوف الكورسات المشترك بها والرصيد والنقاط.
        </p>
        <div className="flex items-center justify-center gap-3 pt-1">
          <Link
            href="/login"
            className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-brand-gradient text-white font-semibold text-sm hover:brightness-110 transition shadow-glow-brand"
          >
            تسجيل الدخول
          </Link>
          <Link href="/signup" className="text-sm text-stone-400 hover:text-stone-100 transition-colors">
            إنشاء حساب
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-6xl mx-auto px-5 sm:px-8 py-12 lg:py-16 space-y-12">
      <section className="relative overflow-hidden rounded-2xl border-gradient p-6 shadow-card flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-20 right-0 h-40 w-64 rounded-full bg-brand-gradient opacity-[0.3] blur-3xl"
        />
        <div className="relative flex items-center gap-4">
          {profile?.photoURL ? (
            <img
              src={profile.photoURL}
              alt={profile.displayName}
              className="w-14 h-14 rounded-full object-cover ring-2 ring-brand-400/40"
            />
          ) : (
            <div className="w-14 h-14 rounded-full bg-brand-gradient text-white flex items-center justify-center text-xl font-semibold">
              {profile?.displayName?.[0] || "C"}
            </div>
          )}
          <div className="min-w-0">
            <h1 className="text-lg font-bold text-stone-50 truncate">
              {profile?.displayName}
            </h1>
            <p className="text-sm text-stone-500 truncate" dir="ltr">
              {profile?.email}
            </p>
          </div>
        </div>

        <dl className="relative grid grid-cols-3 gap-4 sm:gap-8 text-sm">
          <div className="sm:text-center">
            <dt className="text-stone-500">مشترك بها</dt>
            <dd className="text-stone-50 font-bold text-lg mt-0.5 tabular-nums">
              {subscribedCourses.length}
            </dd>
          </div>
          <div className="sm:text-center">
            <dt className="text-stone-500">المحفظة</dt>
            <dd className="text-stone-50 font-bold text-lg mt-0.5 tabular-nums">
              {profile?.price ?? 0}
            </dd>
          </div>
          <div className="sm:text-center">
            <dt className="text-stone-500">النقاط</dt>
            <dd className="text-stone-50 font-bold text-lg mt-0.5 tabular-nums">
              {profile?.points ?? 0}
            </dd>
          </div>
        </dl>
      </section>

      <section className="space-y-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-gradient mb-1.5">حسابي</p>
            <h2 className="text-xl font-semibold text-stone-50 tracking-tight">
              الاشتراكات
            </h2>
          </div>
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-stone-400 hover:text-stone-100 transition-colors"
          >
            المشاهدة في التطبيق
          </a>
        </div>

        {subscribedCourses.length === 0 ? (
          <div className="rounded-2xl border border-white/[0.07] bg-ink-850/50 p-10 text-center space-y-3">
            <p className="text-sm text-stone-200">لسه مشتركتش في كورس.</p>
            <p className="text-sm text-stone-500">
              تصفّح الكورسات هنا، والاشتراك من التطبيق.
            </p>
            <Link
              href="/courses"
              className="inline-block text-sm text-brand-300 hover:text-brand-200 transition-colors"
            >
              تصفّح الكورسات
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {subscribedCourses.map((course) => (
              <CourseCard key={course.docId} course={course} />
            ))}
          </div>
        )}
      </section>

      {favoriteCourses.length > 0 && (
        <section className="space-y-5">
          <h2 className="text-xl font-semibold text-stone-50 flex items-center gap-2 tracking-tight">
            <Heart className="w-4 h-4 text-rose-400" />
            المفضلة
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {favoriteCourses.map((course) => (
              <CourseCard key={course.docId} course={course} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
