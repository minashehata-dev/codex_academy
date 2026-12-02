import React, { Suspense } from "react";
import type { Metadata } from "next";
import { getAllCoursesServer } from "@/lib/firestore-server";
import CoursesCatalogClient from "@/components/CoursesCatalogClient";
import { T } from "@/context/LocaleContext";
export const revalidate = 300;

export const metadata: Metadata = {
  title: "جميع الكورسات والبحث",
  description:
    "ابحث وتصفح جميع الكورسات البرمجية في منصة Codex Academy مع التفاصيل الكاملة والأسعار وعدد الدروس.",
};

export default async function CoursesPage() {
  const courses = await getAllCoursesServer();

  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-12 text-center text-sm text-slate-500">
          <T k="catalog.loading" />
        </div>
      }
    >
      <CoursesCatalogClient initialCourses={courses} />
    </Suspense>
  );
}
