import React from "react";

export default function Loading() {
  return (
    <div className="w-full max-w-6xl mx-auto px-5 sm:px-8 py-14 animate-pulse">
      <div className="space-y-3">
        <div className="h-4 w-24 rounded-full bg-white/[0.06]" />
        <div className="h-8 w-64 max-w-full rounded-xl bg-white/[0.07]" />
        <div className="h-4 w-80 max-w-full rounded-full bg-white/[0.05]" />
      </div>

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="rounded-2xl border border-white/[0.07] bg-ink-850/50 overflow-hidden"
          >
            <div className="h-44 bg-white/[0.04]" />
            <div className="p-4 space-y-3">
              <div className="h-4 w-3/4 rounded-full bg-white/[0.06]" />
              <div className="h-3.5 w-full rounded-full bg-white/[0.05]" />
              <div className="h-3.5 w-2/3 rounded-full bg-white/[0.05]" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
