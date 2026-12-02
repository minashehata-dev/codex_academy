import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { Download, Mail, LifeBuoy, BookOpen, ChevronLeft } from "lucide-react";
import { PLAY_STORE_URL } from "@/lib/auth-errors";
import { T } from "@/context/LocaleContext";

export const metadata: Metadata = {
  title: "تواصل معنا والدعم",
  description:
    "طرق التواصل والدعم الفني لمنصة Codex Academy: حمّل التطبيق، راسلنا، أو تصفّح الكورسات والمسارات.",
};

const supportEmail = process.env.NEXT_PUBLIC_SUPPORT_EMAIL;

const SUPPORT_FACEBOOK_URL =
  "https://www.facebook.com/profile.php?id=61593642573383&locale=ar_AR";

export default function ContactPage() {
  return (
    <div className="relative w-full max-w-4xl mx-auto px-5 sm:px-8 py-12 lg:py-16 space-y-8">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-16 right-0 h-56 w-56 rounded-full bg-brand-gradient opacity-[0.28] blur-[100px]"
      />

      <div className="relative">
        <p className="text-xs font-semibold text-gradient mb-1.5"><T k="contact.kicker" /></p>
        <h1 className="text-2xl sm:text-3xl font-bold text-stone-50 tracking-tight">
          <T k="contact.title" />
        </h1>
        <p className="text-sm text-stone-400 mt-3 leading-7 max-w-xl">
          <T k="contact.desc" />
        </p>
      </div>

      <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-5">
        <section className="rounded-2xl border border-edge/[0.07] bg-ink-850/60 surface p-6 space-y-3">
          <span className="w-10 h-10 rounded-xl bg-brand-gradient-soft ring-1 ring-brand-400/25 flex items-center justify-center">
            <LifeBuoy className="w-5 h-5 text-brand-200 light:text-brand-600" />
          </span>
          <h2 className="font-semibold text-stone-50"><T k="contact.supportTech" /></h2>
          <p className="text-sm text-stone-500 leading-7">
            <T k="contact.supportTechDesc" />
          </p>
          <a
            href={SUPPORT_FACEBOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-brand-300 hover:text-brand-200 transition-colors"
          >
            <T k="contact.contactSupport" />
            <ChevronLeft className="w-4 h-4 ltr:rotate-180" />
          </a>
        </section>

        <section className="rounded-2xl border border-edge/[0.07] bg-ink-850/60 surface p-6 space-y-3">
          <span className="w-10 h-10 rounded-xl bg-brand-gradient-soft ring-1 ring-brand-400/25 flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-brand-200 light:text-brand-600" />
          </span>
          <h2 className="font-semibold text-stone-50"><T k="contact.beforeAsk" /></h2>
          <p className="text-sm text-stone-500 leading-7">
            <T k="contact.beforeAskDesc" />
          </p>
          <Link
            href="/#faq"
            className="inline-flex items-center gap-2 text-sm text-brand-300 hover:text-brand-200 transition-colors"
          >
            <T k="contact.faq" />
            <ChevronLeft className="w-4 h-4 ltr:rotate-180" />
          </Link>
        </section>

        {supportEmail && (
          <section className="rounded-2xl border border-edge/[0.07] bg-ink-850/60 surface p-6 space-y-3">
            <span className="w-10 h-10 rounded-xl bg-brand-gradient-soft ring-1 ring-brand-400/25 flex items-center justify-center">
              <Mail className="w-5 h-5 text-brand-200 light:text-brand-600" />
            </span>
            <h2 className="font-semibold text-stone-50"><T k="contact.emailTitle" /></h2>
            <p className="text-sm text-stone-500 leading-7">
              <T k="contact.emailDesc" />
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

        <section className="rounded-2xl border border-edge/[0.07] bg-ink-850/60 surface p-6 space-y-3">
          <span className="w-10 h-10 rounded-xl bg-brand-gradient-soft ring-1 ring-brand-400/25 flex items-center justify-center">
            <Download className="w-5 h-5 text-brand-200 light:text-brand-600" />
          </span>
          <h2 className="font-semibold text-stone-50"><T k="contact.downloadTitle" /></h2>
          <p className="text-sm text-stone-500 leading-7">
            <T k="contact.downloadDesc" />
          </p>
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-brand-gradient text-white text-sm font-semibold hover:brightness-110 transition shadow-glow-brand"
          >
            <Download className="w-4 h-4" />
            <T k="contact.downloadBtn" />
          </a>
        </section>
      </div>
    </div>
  );
}
