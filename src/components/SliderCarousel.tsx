"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft } from "lucide-react";
import { SliderBanner } from "@/lib/types";

export default function SliderCarousel({ banners }: { banners: SliderBanner[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (banners.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [banners.length]);

  if (!banners.length) return null;

  const current = banners[Math.min(index, banners.length - 1)];

  return (
    <div className="relative rounded-2xl overflow-hidden border-gradient bg-ink-850">
      <div className="relative h-64 sm:h-72 lg:h-80 w-full">
        {current.image && (
          <Image
            src={current.image}
            alt={current.name}
            fill
            sizes="(max-width: 1024px) 100vw, 560px"
            className="object-cover"
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-transparent flex items-end p-5 sm:p-6">
          <div className="flex items-end justify-between gap-4 w-full">
            <h2 className="text-stone-50 font-semibold text-lg sm:text-xl leading-snug max-w-[70%]">
              {current.name}
            </h2>
            <Link
              href={
                current.querySearch
                  ? `/courses?q=${encodeURIComponent(current.querySearch)}`
                  : "/courses"
              }
              className="inline-flex items-center justify-center gap-1 text-sm font-medium text-white bg-brand-gradient hover:brightness-110 rounded-lg px-3.5 py-2 transition shrink-0 shadow-soft"
            >
              عرض
              <ChevronLeft className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {banners.length > 1 && (
        <div className="absolute top-3.5 left-3.5 flex items-center gap-1.5">
          {banners.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`الشريحة ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                i === index ? "w-6 bg-white" : "w-1.5 bg-white/40 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
