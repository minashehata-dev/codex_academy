import React from "react";
import Image from "next/image";
import type { Metadata } from "next";
import { getFrameworksServer } from "@/lib/firestore-server";
import GradientHoverLink from "@/components/GradientHoverLink";
import { T } from "@/context/LocaleContext";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "المسارات",
  description:
    "استعرض المسارات التعليمية والباقات المتخصصة في منصة Codex Academy.",
};

export default async function TracksPage() {
  const frameworks = await getFrameworksServer();

  return (
    <div className="relative w-full max-w-6xl mx-auto px-5 sm:px-8 py-12 lg:py-16 space-y-8">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-16 right-0 h-64 w-64 rounded-full bg-brand-gradient opacity-[0.3] blur-[100px]"
      />
      <div className="relative">
        <p className="text-xs font-semibold text-gradient mb-1.5">
          <T k="tracks.kicker" />
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold text-stone-50 tracking-tight">
          <T k="tracks.title" />
        </h1>
        <p className="text-sm text-stone-500 mt-2">
          <T k="tracks.count" vars={{ n: frameworks.length }} />
        </p>
      </div>

      {frameworks.length === 0 ? (
        <p className="rounded-2xl border border-edge/[0.07] bg-ink-850/50 p-12 text-center text-sm text-stone-500">
          <T k="tracks.empty" />
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {frameworks.map((track) => {
            const isFree =
              !track.price ||
              track.price === "0" ||
              track.price === "0.0" ||
              Number(track.price) === 0;

            return (
              <GradientHoverLink
                key={track.docId}
                href={`/courses?q=${encodeURIComponent(track.name)}`}
                className="rounded-2xl border border-edge/[0.07] bg-ink-850/60 surface overflow-hidden hover:bg-ink-800/70 transition-colors"
              >
                <div className="relative h-40 bg-ink-800 overflow-hidden">
                  {track.image && (
                    <Image
                      src={track.image}
                      alt={track.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/10 to-transparent" />
                  <span className="absolute bottom-3 end-3 px-2.5 py-1 rounded-lg bg-brand-gradient text-xs font-semibold text-white ring-1 ring-white/20 shadow-soft">
                    {isFree ? (
                      <T k="common.free" />
                    ) : (
                      <T k="common.priceEgp" vars={{ price: track.price }} />
                    )}
                  </span>
                </div>
                <div className="p-4 space-y-1.5">
                  <h2 className="font-semibold text-stone-50 text-[15px] leading-6">
                    {track.name}
                  </h2>
                  <p className="text-sm text-stone-500 leading-6 line-clamp-3">
                    {track.description}
                  </p>
                </div>
              </GradientHoverLink>
            );
          })}
        </div>
      )}
    </div>
  );
}
