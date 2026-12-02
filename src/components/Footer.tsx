import React from "react";
import Link from "next/link";
import { Download } from "lucide-react";
import { PLAY_STORE_URL } from "@/lib/auth-errors";

export default function Footer() {
  return (
    <footer className="relative mt-20 bg-ink-950/60">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-hairline-gradient opacity-80"
      />
      <div className="w-full max-w-6xl mx-auto px-5 sm:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-2 max-w-sm">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="font-bold text-gradient text-[15px] tracking-tight">
                Codex Academy
              </span>
            </div>
            <p className="text-sm text-stone-500 leading-7">
              استعراض الكورسات والمسارات التعليمية. الاشتراك ومشاهدة الدروس
              متاحان من خلال تطبيق Codex Academy بنفس الحساب.
            </p>
          </div>

          <div className="flex flex-col gap-3 text-sm">
            <span className="text-stone-200 font-medium mb-1">تنقّل</span>
            <Link href="/" className="text-stone-400 hover:text-stone-100 transition-colors w-fit">
              الرئيسية
            </Link>
            <Link href="/courses" className="text-stone-400 hover:text-stone-100 transition-colors w-fit">
              الكورسات
            </Link>
            <Link href="/tracks" className="text-stone-400 hover:text-stone-100 transition-colors w-fit">
              المسارات
            </Link>
            <Link href="/my-courses" className="text-stone-400 hover:text-stone-100 transition-colors w-fit">
              كورساتي
            </Link>
            <Link href="/contact" className="text-stone-400 hover:text-stone-100 transition-colors w-fit">
              تواصل معنا
            </Link>
          </div>

          <div className="text-sm">
            <span className="text-stone-200 font-medium block mb-3">التطبيق</span>
            <p className="text-stone-500 leading-7 mb-4">
              حمّل التطبيق للاشتراك ومشاهدة الدروس في أي وقت.
            </p>
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-white/[0.09] bg-white/[0.03] text-stone-100 hover:bg-white/[0.06] transition-colors w-fit"
            >
              <Download className="w-4 h-4" />
              تحميل التطبيق
            </a>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-500">
          <span>© {new Date().getFullYear()} Codex Academy — جميع الحقوق محفوظة.</span>
          <span>صُنع بعناية لمتعلّمي البرمجة العرب.</span>
        </div>
      </div>
    </footer>
  );
}
