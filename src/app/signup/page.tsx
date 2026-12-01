"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  createUserWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { Eye, EyeOff } from "lucide-react";
import { auth, db } from "@/lib/firebase";
import { getArabicAuthError } from "@/lib/auth-errors";

const EMAILJS_SERVICE_ID = "service_980t32u";
const EMAILJS_TEMPLATE_ID = "template_cbk47ub";
const EMAILJS_PUBLIC_KEY = "ktMt8cubake8JZzfP";

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [obscure, setObscure] = useState(true);
  const [acceptTerms, setAcceptTerms] = useState(false);

  const [step, setStep] = useState<"form" | "otp">("form");
  const [generatedOtp, setGeneratedOtp] = useState<string | null>(null);
  const [otpExpiresAt, setOtpExpiresAt] = useState<number>(0);
  const [enteredOtp, setEnteredOtp] = useState("");
  const [cooldown, setCooldown] = useState(0);

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const getPasswordStrength = (pwd: string) => {
    if (!pwd) return { score: 0, label: "", color: "bg-transparent" };
    let score = 0;
    if (pwd.length >= 8) score += 25;
    if (/[A-Z]/.test(pwd)) score += 25;
    if (/[a-z]/.test(pwd)) score += 25;
    if (/[0-9]/.test(pwd)) score += 15;
    if (/[!@#$%^&*(),.?":{}|<>]/.test(pwd)) score += 10;

    if (score <= 25) return { score, label: "ضعيفة", color: "bg-rose-500" };
    if (score <= 50) return { score, label: "متوسطة", color: "bg-amber-500" };
    if (score <= 75) return { score, label: "جيدة", color: "bg-indigo-500" };
    return { score: 100, label: "قوية", color: "bg-emerald-500" };
  };

  const strength = getPasswordStrength(password);

  const sendOtpEmail = async () => {
    const otp = String(Math.floor(100000 + Math.random() * 900000));
    const expires = Date.now() + 15 * 60 * 1000;
    const expiryDate = new Date(expires);
    const timeStr = expiryDate.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
    });

    const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        service_id: EMAILJS_SERVICE_ID,
        template_id: EMAILJS_TEMPLATE_ID,
        user_id: EMAILJS_PUBLIC_KEY,
        template_params: {
          to_email: email.trim(),
          email: email.trim(),
          name: name.trim(),
          otp_code: otp,
          time: timeStr,
        },
      }),
    });

    if (!res.ok) {
      throw new Error("فشل إرسال كود التأكيد، حاول مرة أخرى");
    }

    setGeneratedOtp(otp);
    setOtpExpiresAt(expires);
    setCooldown(60);
    setInfoMsg(`تم إرسال كود التأكيد إلى ${email.trim()}`);
  };

  const handleStartSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);

    const trimmedName = name.trim();
    if (!trimmedName || trimmedName.length > 12) {
      setErrorMsg("الاسم الكامل مطلوب وبحد أقصى 12 حرفاً");
      return;
    }
    if (!email.trim() || password.length < 6) {
      setErrorMsg("أدخل بريداً صالحاً وكلمة مرور من 6 أحرف على الأقل");
      return;
    }
    if (!acceptTerms) {
      setErrorMsg("يجب الموافقة على شروط الاستخدام للمتابعة");
      return;
    }

    setLoading(true);
    try {
      await sendOtpEmail();
      setStep("otp");
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error ? err.message : "تعذر إرسال كود التأكيد"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyAndCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!generatedOtp || Date.now() > otpExpiresAt) {
      setErrorMsg("كود التأكيد منتهي الصلاحية، أعد الإرسال");
      return;
    }
    if (enteredOtp.trim() !== generatedOtp) {
      setErrorMsg("كود التأكيد غير صحيح");
      return;
    }

    setLoading(true);
    try {
      const trimmedName = name.trim();
      const trimmedEmail = email.trim();
      const cred = await createUserWithEmailAndPassword(
        auth,
        trimmedEmail,
        password
      );
      const user = cred.user;
      const defaultPhoto = `https://ui-avatars.com/api/?name=${encodeURIComponent(
        trimmedName
      )}&background=6366F1&color=fff&bold=true`;

      await updateProfile(user, {
        displayName: trimmedName,
        photoURL: defaultPhoto,
      });

      await setDoc(
        doc(db, "users", user.uid),
        {
          uid: user.uid,
          email: trimmedEmail,
          displayName: trimmedName,
          name: trimmedName,
          photoURL: defaultPhoto,
          price: 0,
          LevelProgress: 0,
          ProfileColor: "",
          createdAt: serverTimestamp(),
        },
        { merge: true }
      );

      await setDoc(
        doc(db, "LevelProgress", user.uid),
        {
          uid: user.uid,
          points: 0,
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );

      router.push("/my-courses");
    } catch (err: unknown) {
      const code =
        typeof err === "object" && err && "code" in err
          ? String((err as { code: unknown }).code)
          : "";
      setErrorMsg(getArabicAuthError(code));
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full bg-ink-800/60 border border-white/[0.08] rounded-xl px-3.5 py-3 text-sm text-stone-100 placeholder:text-stone-600 focus:outline-none focus:border-brand-500/60 transition-colors";
  const buttonClass =
    "w-full py-3 rounded-xl bg-brand-gradient text-white font-semibold text-sm transition hover:brightness-110 disabled:opacity-60 shadow-glow-brand";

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
            <h1 className="text-xl font-bold text-stone-50">
              {step === "form" ? "إنشاء حساب" : "تأكيد البريد"}
            </h1>
            <p className="text-sm text-stone-500 leading-6">
              {step === "form"
                ? "حساب واحد للمتجر والتطبيق."
                : `أدخل الكود المرسل إلى ${email}`}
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

          {step === "form" ? (
            <form onSubmit={handleStartSignup} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-sm text-stone-400 block">
                  الاسم الكامل (بحد أقصى 12 حرفاً)
                </label>
                <input
                  type="text"
                  maxLength={12}
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="أدخل اسمك"
                  className={inputClass}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm text-stone-400 block">
                  البريد الإلكتروني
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
                <label className="text-sm text-stone-400 block">
                  كلمة المرور
                </label>
                <div className="relative">
                  <input
                    type={obscure ? "password" : "text"}
                    dir="ltr"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className={`${inputClass} pl-10`}
                  />
                  <button
                    type="button"
                    onClick={() => setObscure((v) => !v)}
                    aria-label="إظهار كلمة المرور"
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-500 hover:text-stone-200 transition-colors"
                  >
                    {obscure ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {password && (
                  <div className="space-y-1.5 pt-1">
                    <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all ${strength.color}`}
                        style={{ width: `${strength.score}%` }}
                      />
                    </div>
                    <span className="text-xs text-stone-500">
                      قوة كلمة المرور: {strength.label}
                    </span>
                  </div>
                )}
              </div>

              <label className="flex items-center gap-2 text-sm text-stone-400 cursor-pointer">
                <input
                  type="checkbox"
                  checked={acceptTerms}
                  onChange={(e) => setAcceptTerms(e.target.checked)}
                  className="rounded border-white/20 bg-white/5 text-brand-500 focus:ring-brand-500"
                />
                <span>أوافق على شروط الاستخدام وسياسة الخصوصية</span>
              </label>

              <button type="submit" disabled={loading} className={buttonClass}>
                {loading ? "جاري إرسال الكود..." : "متابعة"}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyAndCreate} className="space-y-4">
              <input
                type="text"
                dir="ltr"
                maxLength={6}
                required
                value={enteredOtp}
                onChange={(e) => setEnteredOtp(e.target.value.replace(/\D/g, ""))}
                placeholder="000000"
                aria-label="كود التأكيد"
                className="w-full text-center tracking-[0.4em] text-lg bg-ink-800/60 border border-white/[0.08] rounded-xl py-3.5 text-stone-100 focus:outline-none focus:border-brand-500/60 transition-colors"
              />

              <button type="submit" disabled={loading} className={buttonClass}>
                {loading ? "جاري إنشاء الحساب..." : "تأكيد وإنشاء الحساب"}
              </button>

              <div className="flex items-center justify-between text-xs">
                <button
                  type="button"
                  onClick={() => setStep("form")}
                  className="text-stone-500 hover:text-stone-200 transition-colors"
                >
                  تعديل البيانات
                </button>
                <button
                  type="button"
                  disabled={cooldown > 0}
                  onClick={() => sendOtpEmail().catch(() => {})}
                  className="text-brand-300 hover:text-brand-200 disabled:text-stone-600 transition-colors"
                >
                  {cooldown > 0 ? `إعادة الإرسال (${cooldown}ث)` : "إعادة إرسال الكود"}
                </button>
              </div>
            </form>
          )}

          <p className="text-sm text-stone-500 text-center">
            لديك حساب؟{" "}
            <Link href="/login" className="text-brand-300 hover:underline">
              تسجيل الدخول
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
