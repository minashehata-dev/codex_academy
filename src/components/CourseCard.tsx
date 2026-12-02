"use client";

import React from "react";
import Image from "next/image";
import { Heart, PlayCircle, Clock, GitCompare } from "lucide-react";
import { CourseItem } from "@/lib/types";
import { useAuth } from "@/context/AuthContext";
import { useI18n } from "@/context/LocaleContext";
import { useCompare } from "@/context/CompareContext";
import GradientHoverLink from "./GradientHoverLink";

interface CourseCardProps {
  course: CourseItem;
  onNotify?: (msg: string) => void;
}

export default function CourseCard({ course, onNotify }: CourseCardProps) {
  const { subscribedIds, favoriteIds, toggleFavorite } = useAuth();
  const { t } = useI18n();
  const { has: inCompareList, toggle: toggleCompare } = useCompare();
  const isSubscribed =
    subscribedIds.has(course.id) || subscribedIds.has(course.docId);
  const isFavorited =
    favoriteIds.has(course.id) || favoriteIds.has(course.docId);
  const inCompare = inCompareList(course.id);

  const priceNum = Number(course.price);
  const isFree =
    !course.price || course.price === "0" || course.price === "0.0" || priceNum === 0;

  const handleFavClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const res = await toggleFavorite(course.id);
    if (onNotify && res.key) {
      onNotify(t(res.key));
    }
  };

  const handleCompareClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const res = toggleCompare(course.id);
    if (!onNotify) return;
    if (res === "added") onNotify(t("compare.added"));
    else if (res === "removed") onNotify(t("compare.removedMsg"));
    else onNotify(t("compare.max"));
  };

  const hasValidInstructorImg =
    course.instructorImage &&
    !course.instructorImage.includes("photo-1534528741775");

  return (
    <GradientHoverLink
      href={`/courses/${encodeURIComponent(course.id)}`}
      className="flex flex-col rounded-2xl border border-edge/[0.07] bg-ink-850/60 surface overflow-hidden hover:bg-ink-800/70 transition duration-300"
    >
      <div className="relative h-44 w-full bg-ink-800 overflow-hidden">
        {course.image ? (
          <Image
            src={course.image}
            alt={course.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-stone-500 text-sm">
            {t("card.noImage")}
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/15 to-transparent" />

        <button
          onClick={handleFavClick}
          aria-label={t("card.addFav")}
          className="absolute top-2.5 end-2.5 w-8 h-8 rounded-lg bg-ink-950/70 backdrop-blur flex items-center justify-center ring-1 ring-edge/10 hover:bg-ink-950/90 transition-colors"
        >
          <Heart
            className={`w-4 h-4 ${
              isFavorited ? "fill-rose-400 text-rose-400" : "text-stone-200"
            }`}
          />
        </button>

        <button
          onClick={handleCompareClick}
          aria-label={inCompare ? t("compare.remove") : t("compare.add")}
          title={inCompare ? t("compare.remove") : t("compare.add")}
          className={`absolute top-12 end-2.5 w-8 h-8 rounded-lg backdrop-blur flex items-center justify-center ring-1 transition-colors ${
            inCompare
              ? "bg-brand-gradient text-white ring-white/20"
              : "bg-ink-950/70 text-stone-200 ring-edge/10 hover:bg-ink-950/90"
          }`}
        >
          <GitCompare className="w-4 h-4" />
        </button>

        {isSubscribed && (
          <span className="absolute top-2.5 start-2.5 px-2 py-0.5 rounded-lg bg-brand-gradient backdrop-blur text-white text-xs font-semibold ring-1 ring-white/20">
            {t("card.subscribed")}
          </span>
        )}

        <span className="absolute bottom-3 start-3 px-2.5 py-1 rounded-lg bg-brand-gradient text-xs font-semibold text-white ring-1 ring-white/20">
          {isFree ? t("common.free") : t("common.priceEgp", { price: course.price })}
        </span>
      </div>

      <div className="p-4 flex-1 flex flex-col gap-2">
        <h3 className="font-semibold text-stone-50 text-[15px] leading-6 line-clamp-2">
          {course.name}
        </h3>

        <p className="text-sm text-stone-500 line-clamp-2 leading-6">
          {course.description}
        </p>

        <div className="mt-auto pt-3.5 flex items-center gap-4 text-xs text-stone-400 border-t border-edge/[0.06]">
          <span className="inline-flex items-center gap-1.5">
            <PlayCircle className="w-3.5 h-3.5 text-stone-500" />
            {t("card.lessons", { n: course.lessonsCount })}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-stone-500" />
            {course.time || t("common.flexible")}
          </span>
          {hasValidInstructorImg && (
            <Image
              src={course.instructorImage}
              alt=""
              width={24}
              height={24}
              className="w-6 h-6 rounded-full object-cover ring-1 ring-edge/10 ms-auto"
            />
          )}
        </div>
      </div>
    </GradientHoverLink>
  );
}
