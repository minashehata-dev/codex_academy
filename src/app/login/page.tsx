"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
} from "firebase/auth";
import { Eye, EyeOff, X } from "lucide-react";
import { auth } from "@/lib/firebase";
import { getAuthErrorKey } from "@/lib/auth-errors";
import { useI18n } from "@/context/LocaleContext";

export default function LoginPage() {
  const router = useRouter();
  const { t } = useI18n();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [obscure, setObscure] = useState(true);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);

  const [resetOpen, setResetOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetLoading, setResetLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);

    if (!email.trim() || !password) {
      setErrorMsg(t("login.needEmail"));
      return;
    }

    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      router.push("/my-courses");
    } catch (err: unknown) {
      const code =
        typeof err === "object" && err && "code" in err
          ? String((err as { code: unknown }).code)
          : "";
      setErrorMsg(t(getAuthErrorKey(code)));
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);
    if (!resetEmail.trim()) return;

    setResetLoading(true);
    try {
      await sendPasswordResetEmail(auth, resetEmail.trim());
      setResetOpen(false);
      setInfoMsg(t("login.resetSent"));
    } catch (err: unknown) {
      const code =
        typeof err === "object" && err && "code" in err
          ? String((err as { code: unknown }).code)
          : "";
      setErrorMsg(t(getAuthErrorKey(code)));
    } finally {
      setResetLoading(false);
    }
  };

  const inputClass =
    "w-full bg-ink-800/60 border border-edge/[0.08] rounded-xl px-3.5 py-3 text-sm text-stone-100 placeholder:text-stone-600 focus:outline-none focus:border-brand-500/60 transition-colors";

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-5 py-14">
      <div className="w-full max-w-md">
        <div className="rounded-2xl border-gradient p-7 space-y-6 shadow-card">
          <div className="flex items-center gap-2.5">
            <span className="font-bold text-gradient text-[15px] tracking-tight">
              Codex Academy
            </span>
          </div>

          <div className="space-y-1.5">
            <h1 className="text-xl font-bold text-stone-50">{t("login.title")}</h1>
            <p className="text-sm text-stone-500 leading-6">
              {t("login.sub")}
            </p>
          </div>

          {errorMsg && (
            <div className="border border-rose-500/30 bg-rose-500/[0.06] text-rose-200 text-sm rounded-xl px-3.5 py-3">
              {errorMsg}
            </div>
          )}

          {infoMsg && (
            <div className="border border-emerald-500/30 bg-emerald-500/[0.06] text-emerald-200 text-sm rounded-xl px-3.5 py-3">
              {infoMsg}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-sm text-stone-400 block">
                {t("login.email")}
              </label>
              <input
                type="email"
                dir="ltr"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className={inputClass}
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-sm text-stone-400">{t("login.password")}</label>
                <button
                  type="button"
                  onClick={() => {
                    setResetEmail(email);
                    setResetOpen(true);
                  }}
                  className="text-xs text-stone-500 hover:text-stone-300 transition-colors"
                >
                  {t("login.forgot")}
                </button>
              </div>
              <div className="relative">
                <input
                  type={obscure ? "password" : "text"}
                  dir="ltr"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className={`${inputClass} pl-10`}
                />
                <button
                  type="button"
                  onClick={() => setObscure((v) => !v)}
                  aria-label={t("login.showPassword")}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-500 hover:text-stone-200 transition-colors"
                >
                  {obscure ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-brand-gradient text-white font-semibold text-sm transition hover:brightness-110 disabled:opacity-60 shadow-glow-brand"
            >
              {loading ? t("login.loading") : t("login.submit")}
            </button>
          </form>

          <p className="text-sm text-stone-500 text-center">
            {t("login.noAccount")}{" "}
            <Link href="/signup" className="text-brand-300 hover:underline">
              {t("login.createAccount")}
            </Link>
          </p>
        </div>
      </div>

      {/* Reset Password Modal */}
      {resetOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-ink-850 border border-edge/[0.09] rounded-2xl p-6 w-full max-w-sm space-y-4 shadow-card">
            <div className="flex items-start justify-between gap-4">
              <h2 className="text-stone-50 font-semibold">
                {t("login.resetTitle")}
              </h2>
              <button
                type="button"
                onClick={() => setResetOpen(false)}
                aria-label={t("login.close")}
                className="text-stone-500 hover:text-stone-200 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-stone-500 leading-6">
              {t("login.resetDesc")}
            </p>
            <form onSubmit={handleResetPassword} className="space-y-3">
              <input
                type="email"
                dir="ltr"
                required
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
                placeholder="name@example.com"
                className={inputClass}
              />
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setResetOpen(false)}
                  className="px-3.5 py-2.5 text-sm text-stone-400 hover:text-stone-100 transition-colors"
                >
                  {t("login.cancel")}
                </button>
                <button
                  type="submit"
                  disabled={resetLoading}
                  className="px-4 py-2.5 rounded-xl bg-brand-gradient text-white font-semibold text-sm hover:brightness-110 disabled:opacity-60 transition"
                >
                  {resetLoading ? t("login.sending") : t("login.send")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
