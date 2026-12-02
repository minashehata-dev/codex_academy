import React from "react";
import type { Metadata } from "next";
import { getAllCoursesServer } from "@/lib/firestore-server";
import CompareClient from "@/components/CompareClient";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "مقارنة الكورسات",
  description:
    "قارن حتى 3 كورسات برمجية جنبًا إلى جنب: السعر، عدد الدروس، المدة، المشاهدات والوصف في جدول واحد واضح.",
};

export default async function ComparePage() {
  const courses = await getAllCoursesServer();
  return <CompareClient allCourses={courses} />;
}
