import React from "react";
import { getAllCoursesServer } from "@/lib/firestore-server";
import MyCoursesClient from "@/components/MyCoursesClient";
import type { Metadata } from "next";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "كورساتي واشتراكاتي",
  description: "استعرض الكورسات المشترك بها، المفضلة، ورصيد حسابك في Codex Academy.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function MyCoursesPage() {
  const courses = await getAllCoursesServer();
  return <MyCoursesClient allCourses={courses} />;
}
