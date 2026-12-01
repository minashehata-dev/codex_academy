import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllCoursesServer, getCourseByIdServer } from "@/lib/firestore-server";
import CourseDetailClient from "@/components/CourseDetailClient";

export const revalidate = 300;

export async function generateStaticParams() {
  const courses = await getAllCoursesServer();
  return courses.map((course) => ({
    id: course.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const course = await getCourseByIdServer(id);

  if (!course) {
    return {
      title: "الكورس غير موجود",
    };
  }

  return {
    title: course.name,
    description: course.description,
    openGraph: {
      title: `${course.name} | Codex Academy Store`,
      description: course.description,
      images: course.image ? [{ url: course.image }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: course.name,
      description: course.description,
      images: course.image ? [course.image] : [],
    },
  };
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const course = await getCourseByIdServer(id);

  if (!course) {
    notFound();
  }

  const priceNum = Number(course.price);
  const isFree = !course.price || priceNum === 0;
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://codexacademy.store";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.name,
    description: course.description,
    image: course.image || undefined,
    url: `${siteUrl}/courses/${encodeURIComponent(course.id)}`,
    inLanguage: "ar",
    provider: {
      "@type": "Organization",
      name: "Codex Academy",
      url: siteUrl,
    },
    isAccessibleForFree: isFree,
    offers: {
      "@type": "Offer",
      price: Number.isFinite(priceNum) ? priceNum : 0,
      priceCurrency: "EGP",
      availability: "https://schema.org/InStock",
      url: `${siteUrl}/courses/${encodeURIComponent(course.id)}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <CourseDetailClient course={course} />
    </>
  );
}
