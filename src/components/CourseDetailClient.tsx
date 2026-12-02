"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Heart, Lock, ChevronLeft, ChevronDown, Clock, PlayCircle, Eye, Share2 } from "lucide-react";
import { CourseItem } from "@/lib/types";
import { PLAY_STORE_URL } from "@/lib/auth-errors";
import { useAuth } from "@/context/AuthContext";

export default function CourseDetailClient({ course }: { course: CourseItem }) {
  const { user, subscribedIds, favoriteIds, toggleFavorite } = useAuth();
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [expandedDesc, setExpandedDesc] = useState(false);

  const isSubscribed =
    subscribedIds.has(course.id) || subscribedIds.has(course.docId);
  const isFavorited =
    favoriteIds.has(course.id) || favoriteIds.has(course.docId);

  const priceNum = Number(course.price);
  const isFree =
    !course.price || course.price === "0" || course.price === "0.0" || priceNum === 0;

  const handleFav = async () => {
    const res = await toggleFavorite(course.id);
    if (res.message) {
      setToastMsg(res.message);
      setTimeout(() => setToastMsg(null), 3000);
    }
  };

  const handleShare = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    try {
      if (typeof navigator !== "undefined" && navigator.share) {
        await navigator.share({ title: course.name, text: course.description, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setToastMsg("تم نسخ رابط الكورس");
      setTimeout(() => setToastMsg(null), 3000);
    } catch {
      // ألغى المستخدم المشاركة أو فشل النسخ
    }
  };

  return (
    <div className="relative w-full max-w-6xl mx-auto px-5 sm:px-8 py-10 lg:py-14 space-y-8">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-16 right-0 h-64 w-64 rounded-full bg-brand-gradient opacity-[0.3] blur-[110px]"
      />
      {toastMsg && (
        <div className="fixed bottom-5 left-5 z-50 bg-ink-800 border border-white/[0.09] text-stone-100 text-sm px-4 py-3 rounded-xl shadow-soft">
          {toastMsg}
        </div>
      )}

      <nav className="flex items-center gap-2 text-sm text-stone-500">
        <Link href="/courses" className="hover:text-stone-200 transition-colors">
          الكورسات
        </Link>
        <ChevronLeft className="w-3.5 h-3.5" />
        <span className="text-stone-300 truncate max-w-[60vw]">{course.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
        <div className="lg:col-span-2 space-y-10">
          <div>
            {course.image && (
              <div className="h-56 sm:h-72 lg:h-80 w-full rounded-2xl overflow-hidden mb-6 relative border-gradient shadow-card">
                <img
                  src={course.image}
                  alt={course.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/60 via-ink-950/10 to-transparent" />
                {isSubscribed && (
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-brand-gradient backdrop-blur text-white text-xs font-semibold ring-1 ring-white/20">
                    مشترك
                  </span>
                )}
              </div>
            )}

            <div className="flex items-start justify-between gap-4">
              <h1 className="text-2xl sm:text-3xl font-bold text-stone-50 leading-snug tracking-tight">
                {course.name}
              </h1>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={handleShare}
                  className="p-2.5 rounded-xl border border-white/[0.09] bg-white/[0.03] text-stone-400 hover:text-stone-100 hover:bg-white/[0.06] transition-colors"
                  title="مشاركة الكورس"
                  aria-label="مشاركة الكورس"
                >
                  <Share2 className="w-5 h-5" />
                </button>
                <button
                  onClick={handleFav}
                  className="p-2.5 rounded-xl border border-white/[0.09] bg-white/[0.03] text-stone-400 hover:text-stone-100 hover:bg-white/[0.06] transition-colors"
                  title="إضافة للمفضلة"
                  aria-label="إضافة للمفضلة"
                >
                  <Heart
                    className={`w-5 h-5 ${
                      isFavorited ? "fill-rose-400 text-rose-400" : ""
                    }`}
                  />
                </button>
              </div>
            </div>

            <p
              className={`mt-4 text-base text-stone-400 leading-8 whitespace-pre-line ${
                expandedDesc ? "" : "line-clamp-4"
              }`}
            >
              {course.description}
            </p>
            {course.description.length > 220 && (
              <button
                onClick={() => setExpandedDesc((v) => !v)}
                className="mt-2 inline-flex items-center gap-1 text-sm text-brand-300 hover:text-brand-200 transition-colors"
              >
                {expandedDesc ? "عرض أقل" : "اقرأ المزيد"}
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    expandedDesc ? "rotate-180" : ""
                  }`}
                />
              </button>
            )}

            <dl className="mt-6 flex flex-wrap gap-3 text-sm">
              <div className="inline-flex items-center gap-2 rounded-xl border border-white/[0.07] bg-ink-850/60 px-3.5 py-2">
                <Clock className="w-4 h-4 text-brand-300" />
                <dt className="text-stone-500">المدة</dt>
                <dd className="text-stone-200">{course.time || "مرن"}</dd>
              </div>
              <div className="inline-flex items-center gap-2 rounded-xl border border-white/[0.07] bg-ink-850/60 px-3.5 py-2">
                <PlayCircle className="w-4 h-4 text-brand-300" />
                <dt className="text-stone-500">الدروس</dt>
                <dd className="text-stone-200">{course.lessonsCount}</dd>
              </div>
              <div className="inline-flex items-center gap-2 rounded-xl border border-white/[0.07] bg-ink-850/60 px-3.5 py-2">
                <Eye className="w-4 h-4 text-brand-300" />
                <dt className="text-stone-500">المشاهدات</dt>
                <dd className="text-stone-200">{course.value || "0"}</dd>
              </div>
            </dl>
          </div>

          <div className="space-y-4">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="text-lg font-semibold text-stone-50">المحتوى</h2>
              {!isSubscribed && (
                <span className="text-xs text-stone-500 flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5" />
                  عرض المنهج فقط
                </span>
              )}
            </div>

            {course.lessons.length === 0 ? (
              <p className="text-sm text-stone-500 rounded-2xl border border-white/[0.07] p-6">
                قائمة الدروس هتتضاف قريباً.
              </p>
            ) : (
              <div className="rounded-2xl border border-white/[0.07] bg-ink-850/50 surface overflow-hidden divide-y divide-white/[0.05]">
                {course.lessons.map((lesson, idx) => (
                  <details key={`${lesson.title}-${idx}`} className="group">
                    <summary className="flex items-center gap-3 px-4 py-3.5 cursor-pointer list-none [&::-webkit-details-marker]:hidden hover:bg-white/[0.02] transition-colors">
                      <span className="w-6 h-6 rounded-lg bg-white/[0.04] text-xs font-semibold text-stone-400 flex items-center justify-center tabular-nums shrink-0">
                        {idx + 1}
                      </span>
                      <span className="text-sm text-stone-200 flex-1">
                        {lesson.title}
                      </span>
                      {!isSubscribed && (
                        <Lock className="w-3.5 h-3.5 text-stone-600 shrink-0" />
                      )}
                      {lesson.description && (
                        <ChevronDown className="w-4 h-4 text-stone-500 shrink-0 transition-transform group-open:rotate-180" />
                      )}
                    </summary>
                    {lesson.description && (
                      <p className="px-4 pb-4 text-xs text-stone-500 leading-6">
                        {lesson.description}
                      </p>
                    )}
                  </details>
                ))}
              </div>
            )}
          </div>
        </div>

        <aside className="relative overflow-hidden rounded-2xl border-gradient p-6 space-y-5 lg:sticky lg:top-24 shadow-card">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-16 left-0 h-32 w-48 rounded-full bg-brand-gradient opacity-[0.3] blur-3xl"
          />
          <div className="relative">
            <p className="text-sm text-stone-500">السعر</p>
            <p className="text-3xl font-bold text-gradient mt-1 tracking-tight">
              {isFree ? "مجاني" : `${course.price} ج.م`}
            </p>
          </div>

          <p className="relative text-sm text-stone-500 leading-7">
            {isSubscribed
              ? "الكورس مفعّل على حسابك. المشاهدة من تطبيق Codex Academy."
              : "الشراء والمشاهدة من التطبيق. الموقع لعرض التفاصيل فقط."}
          </p>

          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="relative inline-flex items-center justify-center w-full py-3 rounded-xl bg-brand-gradient text-white font-semibold text-sm hover:brightness-110 transition shadow-glow-brand"
          >
            {isSubscribed ? "فتح التطبيق" : "الاشتراك من التطبيق"}
          </a>

          {!user && (
            <p className="text-sm text-stone-500 text-center">
              مشترك؟{" "}
              <Link href="/login" className="text-brand-300 hover:underline">
                سجّل الدخول
              </Link>
            </p>
          )}
        </aside>
      </div>
    </div>
  );
}
