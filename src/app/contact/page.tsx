import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { Download, Mail, LifeBuoy, BookOpen, ChevronLeft } from "lucide-react";
import { PLAY_STORE_URL } from "@/lib/auth-errors";

export const metadata: Metadata = {
  title: "تواصل معنا والدعم",
  description:
    "طرق التواصل والدعم الفني لمنصة Codex Academy: حمّل التطبيق، راسلنا، أو تصفّح الكورسات والمسارات.",
};

const supportEmail = process.env.NEXT_PUBLIC_SUPPORT_EMAIL;

export default function ContactPage() {
  return (
    <div className="relative w-full max-w-4xl mx-auto px-5 sm:px-8 py-12 lg:py-16 space-y-8">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-16 right-0 h-56 w-56 rounded-full bg-brand-gradient opacity-[0.28] blur-[100px]"
      />

      <div className="relative">
        <p className="text-xs font-semibold text-gradient mb-1.5">الدعم</p>
        <h1 className="text-2xl sm:text-3xl font-bold text-stone-50 tracking-tight">
          تواصل معنا
        </h1>
        <p className="text-sm text-stone-400 mt-3 leading-7 max-w-xl">
          عندك سؤال أو محتاج مساعدة في الاشتراك أو تشغيل الدروس؟ تقدر تتواصل
          معانا بالطرق دي.
        </p>
      </div>

      <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-5">
        <section className="rounded-2xl border border-white/[0.07] bg-ink-850/60 surface p-6 space-y-3">
          <span className="w-10 h-10 rounded-xl bg-brand-gradient-soft ring-1 ring-brand-400/25 flex items-center justify-center">
            <LifeBuoy className="w-5 h-5 text-brand-200" />
          </span>
          <h2 className="font-semibold text-stone-50">الدعم الفني</h2>
          <p className="text-sm text-stone-500 leading-7">
            أسرع طريقة للمساعدة هي من داخل تطبيق Codex Academy بنفس حسابك، من
            قسم الدعم/الإعدادات.
          </p>
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-brand-300 hover:text-brand-200 transition-colors"
          >
            فتح صفحة التطبيق
            <ChevronLeft className="w-4 h-4" />
          </a>
        </section>

        <section className="rounded-2xl border border-white/[0.07] bg-ink-850/60 surface p-6 space-y-3">
          <span className="w-10 h-10 rounded-xl bg-brand-gradient-soft ring-1 ring-brand-400/25 flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-brand-200" />
          </span>
          <h2 className="font-semibold text-stone-50">قبل ما تسأل</h2>
          <p className="text-sm text-stone-500 leading-7">
            معظم الأسئلة الشائعة عن الاشتراك والمشاهدة موجودة في الصفحة الرئيسية.
          </p>
          <Link
            href="/#faq"
            className="inline-flex items-center gap-2 text-sm text-brand-300 hover:text-brand-200 transition-colors"
          >
            الأسئلة الشائعة
            <ChevronLeft className="w-4 h-4" />
          </Link>
        </section>

        {supportEmail && (
          <section className="rounded-2xl border border-white/[0.07] bg-ink-850/60 surface p-6 space-y-3">
            <span className="w-10 h-10 rounded-xl bg-brand-gradient-soft ring-1 ring-brand-400/25 flex items-center justify-center">
              <Mail className="w-5 h-5 text-brand-200" />
            </span>
            <h2 className="font-semibold text-stone-50">البريد الإلكتروني</h2>
            <p className="text-sm text-stone-500 leading-7">
              للاستفسارات العامة والشراكات.
            </p>
            <a
              href={`mailto:${supportEmail}`}
              className="inline-flex items-center gap-2 text-sm text-brand-300 hover:text-brand-200 transition-colors"
              dir="ltr"
            >
              {supportEmail}
            </a>
          </section>
        )}

        <section className="rounded-2xl border border-white/[0.07] bg-ink-850/60 surface p-6 space-y-3">
          <span className="w-10 h-10 rounded-xl bg-brand-gradient-soft ring-1 ring-brand-400/25 flex items-center justify-center">
            <Download className="w-5 h-5 text-brand-200" />
          </span>
          <h2 className="font-semibold text-stone-50">حمّل التطبيق</h2>
          <p className="text-sm text-stone-500 leading-7">
            الاشتراك ومشاهدة الدروس كلها من تطبيق Codex Academy.
          </p>
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-brand-gradient text-white text-sm font-semibold hover:brightness-110 transition shadow-glow-brand"
          >
            <Download className="w-4 h-4" />
            تحميل من Google Play
          </a>
        </section>
      </div>
    </div>
  );
}
