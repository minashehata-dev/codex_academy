import React from "react";
import Link from "next/link";
import { Download } from "lucide-react";
import { PLAY_STORE_URL } from "@/lib/auth-errors";
import { T } from "@/context/LocaleContext";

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
              <T k="footer.about" />
            </p>
          </div>

          <div className="flex flex-col gap-3 text-sm">
            <span className="text-stone-200 font-medium mb-1">
              <T k="footer.nav" />
            </span>
            <Link href="/" className="text-stone-400 hover:text-stone-100 transition-colors w-fit">
              <T k="footer.home" />
            </Link>
            <Link href="/courses" className="text-stone-400 hover:text-stone-100 transition-colors w-fit">
              <T k="footer.courses" />
            </Link>
            <Link href="/tracks" className="text-stone-400 hover:text-stone-100 transition-colors w-fit">
              <T k="footer.tracks" />
            </Link>
            <Link href="/my-courses" className="text-stone-400 hover:text-stone-100 transition-colors w-fit">
              <T k="footer.myCourses" />
            </Link>
            <Link href="/contact" className="text-stone-400 hover:text-stone-100 transition-colors w-fit">
              <T k="footer.contact" />
            </Link>
          </div>

          <div className="text-sm">
            <span className="text-stone-200 font-medium block mb-3">
              <T k="footer.app" />
            </span>
            <p className="text-stone-500 leading-7 mb-4">
              <T k="footer.appDesc" />
            </p>
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-edge/[0.09] bg-edge/[0.03] text-stone-100 hover:bg-edge/[0.06] transition-colors w-fit"
            >
              <Download className="w-4 h-4" />
              <T k="footer.download" />
            </a>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-edge/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-500">
          <span>
            <T k="footer.rights" vars={{ year: new Date().getFullYear() }} />
          </span>
          <span>
            <T k="footer.made" />
          </span>
        </div>
      </div>
    </footer>
  );
}
