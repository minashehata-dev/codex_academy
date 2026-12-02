"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="الرجوع إلى الأعلى"
      title="الرجوع إلى الأعلى"
      className="fixed bottom-5 right-5 z-40 w-11 h-11 rounded-full border border-white/[0.1] bg-ink-800/90 backdrop-blur text-stone-200 hover:text-white hover:bg-ink-700 shadow-soft transition-colors"
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  );
}
