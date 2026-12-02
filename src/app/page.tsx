import React from "react";
import Link from "next/link";
import {
  Search,
  Download,
  ChevronLeft,
  ChevronDown,
  GraduationCap,
  Route,
  PlayCircle,
  Eye,
} from "lucide-react";
import {
  getAllCoursesServer,
  getFrameworksServer,
  getSliderBannersServer,
  getTrendingServer,
} from "@/lib/firestore-server";
import { PLAY_STORE_URL } from "@/lib/auth-errors";
import SliderCarousel from "@/components/SliderCarousel";
import CourseCard from "@/components/CourseCard";
import Reveal from "@/components/Reveal";

export const revalidate = 300;

const faqs = [
  {
    q: "إزاي أشترك في كورس؟",
    a: "الاشتراك والدفع والمشاهدة كلها من تطبيق Codex Academy على جوجل بلاي، والموقع هنا لعرض تفاصيل الكورسات والمناهج والأسعار.",
  },
  {
    q: "هل الدروس بتتفرّج عليها من الموقع؟",
    a: "المشاهدة من داخل التطبيق بنفس حسابك. الموقع مخصص للاستعراض ومعرفة تفاصيل الكورس وحالة اشتراكك.",
  },
  {
    q: "إيه اللي بيظهر في حسابي على الموقع؟",
    a: "بتشوف الكورسات المشترك بها، ورصيد المحفظة، والنقاط، وكمان الكورسات اللي ضفتها للمفضلة.",
  },
  {
    q: "هل فيه كورسات أو مسارات مجانية؟",
    a: "أيوه، بعض الكورسات والمسارات بتظهر كـ «مجاني» وتقدر تلاقيها بسهولة في قائمة الكورسات.",
  },
  {
    q: "نفس الحساب بين الموقع والتطبيق؟",
    a: "أيوه، بتسجّل الدخول بنفس البريد الإلكتروني والكلمة السر، فحالة اشتراكك بتتزامن بين الموقع والتطبيق.",
  },
];

export default async function HomePage() {
  const [banners, trending, courses, frameworks] = await Promise.all([
    getSliderBannersServer(),
    getTrendingServer(),
    getAllCoursesServer(),
    getFrameworksServer(),
  ]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "كورسات Codex Academy",
    itemListElement: courses.slice(0, 12).map((course, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "Course",
        name: course.name,
        description: course.description,
        provider: {
          "@type": "Organization",
          name: "Codex Academy",
        },
      },
    })),
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  const totalLessons = courses.reduce((sum, c) => {
    const n = parseInt(String(c.lessonsCount ?? "").replace(/[^\d]/g, ""), 10);
    return sum + (Number.isFinite(n) ? n : 0);
  }, 0);
  const totalViews = trending.reduce((s, t) => s + (Number(t.value) || 0), 0);

  const stats = [
    { icon: GraduationCap, value: courses.length, label: "كورس تدريبي" },
    { icon: Route, value: frameworks.length, label: "مسار تعليمي" },
    { icon: PlayCircle, value: totalLessons, label: "درس عملي" },
    { icon: Eye, value: totalViews, label: "مشاهدة" },
  ].filter((s) => s.value > 0);

  return (
    <div className="w-full max-w-6xl mx-auto px-5 sm:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* Hero */}
      <section className="relative grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-14 items-center pt-12 pb-14 lg:pt-16 lg:pb-16">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 right-[-12%] h-[26rem] w-[26rem] rounded-full bg-brand-gradient opacity-[0.32] blur-[110px] animate-float-soft"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute top-1/3 left-[-10%] h-[20rem] w-[20rem] rounded-full bg-brand-400/25 blur-[120px] animate-float-soft-slow"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-grid opacity-[0.35] [mask-image:radial-gradient(70%_60%_at_50%_35%,black,transparent)]"
        />

        <Reveal className="relative space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-400/25 bg-brand-gradient-soft px-3 py-1.5 text-xs text-stone-200 backdrop-blur">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-300 shadow-glow" />
            منصة تعليمية للبرمجة والتصميم
          </span>

          <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-stone-50 leading-[1.25] tracking-tight">
            تعلّم البرمجة بمحتوى
            <span className="text-gradient">
              {" "}
              عربي عملي
            </span>
          </h1>

          <p className="text-base text-stone-400 leading-7 max-w-md">
            تصفّح الكورسات والمسارات، واشترك من التطبيق. التفاصيل والأسعار وعدد
            الدروس هنا، والمشاهدة بنفس حساب تطبيق Codex Academy.
          </p>

          <form
            action="/courses"
            method="GET"
            className="flex items-center gap-2 max-w-md"
          >
            <div className="flex items-center gap-2 flex-1 border border-white/[0.09] bg-ink-850/70 rounded-xl px-3.5 focus-within:border-brand-500/60 transition-colors">
              <Search className="w-4 h-4 text-stone-500 shrink-0" />
              <input
                type="text"
                name="q"
                aria-label="البحث عن كورس"
                placeholder="اسم الكورس أو التقنية"
                className="w-full bg-transparent text-sm text-stone-100 placeholder:text-stone-500 focus:outline-none py-3"
              />
            </div>
            <button
              type="submit"
              className="px-5 py-3 rounded-xl bg-brand-gradient text-white text-sm font-semibold hover:brightness-110 transition shrink-0 shadow-glow-brand"
            >
              بحث
            </button>
          </form>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/courses"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border-gradient text-sm font-medium text-stone-100 hover:brightness-125 transition shrink-0"
            >
              تصفّح كل الكورسات
              <ChevronLeft className="w-4 h-4" />
            </Link>
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm text-stone-400 hover:text-stone-100 transition-colors"
            >
              <Download className="w-4 h-4" />
              تحميل التطبيق
            </a>
          </div>
        </Reveal>

        <SliderCarousel banners={banners} />
      </section>

      {/* شريط الأرقام */}
      {stats.length > 0 && (
        <Reveal>
        <section className="relative rounded-2xl border-gradient overflow-hidden shadow-card">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 -top-16 h-32 bg-brand-gradient opacity-[0.22] blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-grid opacity-60 [mask-image:radial-gradient(85%_130%_at_50%_40%,black,transparent)]"
          />
          <div className="relative grid grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-4 px-6 py-7">
            {stats.map((s) => (
              <div key={s.label} className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-400/30 to-brand-600/25 ring-1 ring-white/10 flex items-center justify-center shrink-0">
                  <s.icon className="w-5 h-5 text-brand-200" />
                </span>
                <div className="min-w-0">
                  <div className="text-xl sm:text-2xl font-bold text-stone-50 tabular-nums tracking-tight">
                    {s.value.toLocaleString("en-US")}
                  </div>
                  <div className="text-xs sm:text-sm text-stone-400 truncate">
                    {s.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
        </Reveal>
      )}

      {/* الأكثر مشاهدة */}
      {trending.length > 0 && (
        <Reveal>
        <section className="mt-16 space-y-5">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-gradient mb-1.5">
                الأكثر رواجاً
              </p>
              <h2 className="text-xl sm:text-2xl font-semibold text-stone-50 tracking-tight">
                الأكثر مشاهدة
              </h2>
            </div>
          </div>
          <div className="rounded-2xl border border-white/[0.07] bg-ink-850/50 overflow-hidden divide-y divide-white/[0.05]">
            {trending.slice(0, 6).map((item, idx) => (
              <Link
                key={item.docId}
                href={`/courses?q=${encodeURIComponent(item.name)}`}
                className="group flex items-center gap-4 px-5 py-3.5 hover:bg-white/[0.03] transition-colors"
              >
                <span className="w-7 h-7 rounded-lg bg-white/[0.04] text-xs font-semibold text-stone-400 flex items-center justify-center tabular-nums shrink-0 group-hover:text-brand-300 transition-colors">
                  {idx + 1}
                </span>
                <span className="flex-1 text-sm text-stone-200 truncate">
                  {item.name}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-stone-500 tabular-nums shrink-0">
                  <Eye className="w-3.5 h-3.5" />
                  {item.value.toLocaleString("en-US")}
                </span>
              </Link>
            ))}
          </div>
        </section>
        </Reveal>
      )}

      {/* الكورسات */}
      <Reveal>
      <section className="mt-16 space-y-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-gradient mb-1.5">استكشف</p>
            <h2 className="text-xl sm:text-2xl font-semibold text-stone-50 tracking-tight">
              الكورسات
            </h2>
          </div>
          <Link
            href="/courses"
            className="inline-flex items-center justify-center gap-1 text-sm text-stone-400 hover:text-stone-100 transition-colors"
          >
            عرض الكل
            <ChevronLeft className="w-4 h-4" />
          </Link>
        </div>

        {courses.length === 0 ? (
          <p className="text-sm text-stone-500 border border-white/[0.07] rounded-2xl p-10 text-center">
            لا توجد كورسات متاحة حالياً.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {courses.slice(0, 6).map((course) => (
              <CourseCard key={course.docId} course={course} />
            ))}
          </div>
        )}
      </section>
      </Reveal>

      {/* المسارات */}
      {frameworks.length > 0 && (
        <Reveal>
        <section className="mt-16 mb-4 space-y-5">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-gradient mb-1.5">
                تعلّم متسلسل
              </p>
              <h2 className="text-xl sm:text-2xl font-semibold text-stone-50 tracking-tight">
                المسارات
              </h2>
            </div>
            <Link
              href="/tracks"
              className="inline-flex items-center justify-center gap-1 text-sm text-stone-400 hover:text-stone-100 transition-colors"
            >
              كل المسارات
              <ChevronLeft className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {frameworks.slice(0, 6).map((track) => {
              const isFree =
                !track.price ||
                track.price === "0" ||
                track.price === "0.0" ||
                Number(track.price) === 0;
              return (
                <Link
                  key={track.docId}
                  href={`/courses?q=${encodeURIComponent(track.name)}`}
                  className="group rounded-2xl border border-white/[0.07] bg-ink-850/60 overflow-hidden hover:bg-ink-800/70 hover:border-white/[0.14] hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="h-36 bg-ink-800 overflow-hidden">
                    {track.image && (
                      <img
                        src={track.image}
                        alt={track.name}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                      />
                    )}
                  </div>
                  <div className="p-4 space-y-1.5">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-semibold text-stone-50 text-[15px] leading-6">
                        {track.name}
                      </h3>
                      <span className="text-sm text-brand-300 font-medium shrink-0">
                        {isFree ? "مجاني" : `${track.price} ج.م`}
                      </span>
                    </div>
                    <p className="text-sm text-stone-500 line-clamp-2 leading-6">
                      {track.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
        </Reveal>
      )}

      {/* الأسئلة الشائعة */}
      <Reveal>
      <section id="faq" className="mt-16 mb-6 space-y-5 scroll-mt-24">
        <div>
          <p className="text-xs font-semibold text-gradient mb-1.5">
            أسئلة متكرّرة
          </p>
          <h2 className="text-xl sm:text-2xl font-semibold text-stone-50 tracking-tight">
            الأسئلة الشائعة
          </h2>
        </div>
        <div className="rounded-2xl border border-white/[0.07] bg-ink-850/50 divide-y divide-white/[0.05] overflow-hidden">
          {faqs.map((f) => (
            <details key={f.q}>
              <summary className="flex items-center justify-between gap-4 px-5 py-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden text-sm font-medium text-stone-100 hover:bg-white/[0.03] transition-colors">
                {f.q}
                <ChevronDown className="w-4 h-4 text-stone-500 shrink-0 transition-transform [details[open]_&]:rotate-180" />
              </summary>
              <p className="px-5 pb-4 text-sm text-stone-400 leading-7">
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </section>
      </Reveal>
    </div>
  );
}
