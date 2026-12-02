"use client";

import React from "react";
import Link from "next/link";

/**
 * رابط بطاقة بتأثير تدرّج يتبع مؤشر الماوس داخل البطاقة.
 */
export default function GradientHoverLink({
  href,
  className = "",
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <Link
      href={href}
      onMouseMove={handleMouseMove}
      className={`group relative ${className}`}
    >
      {children}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(520px circle at var(--mx, 50%) var(--my, 50%), rgba(34,199,155,0.30) 0%, rgba(34,199,155,0.14) 34%, rgba(34,199,155,0.05) 58%, transparent 76%)",
        }}
      />
    </Link>
  );
}
