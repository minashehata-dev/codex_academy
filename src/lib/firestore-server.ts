import {
  CourseItem,
  CourseLesson,
  SliderBanner,
  TrackPackage,
  TrendingItem,
} from "./types";

const PROJECT_ID = "codexacademy-35aa6";
const BASE_URL = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents`;

type FirestoreValue = {
  stringValue?: string;
  integerValue?: string;
  doubleValue?: number;
  booleanValue?: boolean;
  timestampValue?: string;
  nullValue?: null;
  mapValue?: { fields?: Record<string, FirestoreValue> };
  arrayValue?: { values?: FirestoreValue[] };
};

interface FirestoreDoc {
  name: string;
  fields?: Record<string, FirestoreValue>;
}

function decodeValue(val: FirestoreValue | undefined): unknown {
  if (!val) return undefined;
  if (val.stringValue !== undefined) return val.stringValue;
  if (val.integerValue !== undefined) return Number(val.integerValue);
  if (val.doubleValue !== undefined) return val.doubleValue;
  if (val.booleanValue !== undefined) return val.booleanValue;
  if (val.timestampValue !== undefined) return val.timestampValue;
  if (val.nullValue !== undefined) return null;
  if (val.mapValue) {
    const result: Record<string, unknown> = {};
    const fields = val.mapValue.fields ?? {};
    for (const [k, v] of Object.entries(fields)) {
      result[k] = decodeValue(v);
    }
    return result;
  }
  if (val.arrayValue) {
    return (val.arrayValue.values ?? []).map((v) => decodeValue(v));
  }
  return undefined;
}

function decodeDoc(doc: FirestoreDoc): { docId: string; data: Record<string, unknown> } {
  const parts = doc.name.split("/");
  const docId = parts[parts.length - 1] ?? "";
  const data: Record<string, unknown> = {};
  if (doc.fields) {
    for (const [key, val] of Object.entries(doc.fields)) {
      data[key] = decodeValue(val);
    }
  }
  return { docId, data };
}

async function fetchCollection(collection: string): Promise<Array<{ docId: string; data: Record<string, unknown> }>> {
  try {
    const res = await fetch(`${BASE_URL}/${collection}?pageSize=100`, {
      next: { revalidate: 300 },
    });
    if (!res.ok) return [];
    const json = (await res.json()) as { documents?: FirestoreDoc[] };
    return (json.documents ?? []).map(decodeDoc);
  } catch {
    return [];
  }
}

function extractLessons(urlField: unknown): CourseLesson[] {
  if (!urlField || typeof urlField !== "object") return [];
  const lessons: CourseLesson[] = [];
  const entries = Object.entries(urlField as Record<string, unknown>);

  for (const [courseTitle, innerContent] of entries) {
    if (innerContent && typeof innerContent === "object") {
      for (const [fieldName, fieldValue] of Object.entries(
        innerContent as Record<string, unknown>
      )) {
        if (typeof fieldValue === "string") {
          const cleaned = fieldValue.replaceAll('"', "").replaceAll("\\", "").trim();
          if (cleaned.includes("youtube.com") || cleaned.includes("youtu.be")) {
            const isUrlField =
              fieldName.includes("http://") ||
              fieldName.includes("https://") ||
              fieldName.includes("youtube") ||
              fieldName.includes("youtu.be");
            lessons.push({
              title: courseTitle,
              description: isUrlField ? "درس تعليمي" : fieldName,
            });
          }
        }
      }
    }
  }

  lessons.sort((a, b) => a.title.localeCompare(b.title, "ar"));
  return lessons;
}

function mapCourse(docId: string, d: Record<string, unknown>): CourseItem {
  const id = String(d.id ?? docId).trim() || docId;
  const lessons = extractLessons(d.url);
  return {
    docId,
    id,
    name: String(d.name ?? "كورس بدون عنوان"),
    description: String(d.description ?? "لا يوجد وصف متاح حالياً لهذا الكورس."),
    image: String(d.image ?? ""),
    price: String(d.price ?? d.Price ?? "0").trim(),
    time: String(d.Time ?? d.time ?? "").trim(),
    lessonsCount: String(d.Lesson ?? d.lessons ?? (lessons.length > 0 ? lessons.length : "0")).trim(),
    instructorImage: String(d.instructor_image ?? d.avatar ?? "").trim(),
    color: String(d.color ?? d.card_color ?? d.image_color ?? "").trim(),
    value: String(d.value ?? d.viewers ?? d.students ?? "0").trim(),
    lessons,
  };
}

export async function getAllCoursesServer(): Promise<CourseItem[]> {
  const docs = await fetchCollection("Courses");
  return docs.map(({ docId, data }) => mapCourse(docId, data));
}

export async function getCourseByIdServer(courseId: string): Promise<CourseItem | null> {
  const courses = await getAllCoursesServer();
  const decoded = decodeURIComponent(courseId).trim();
  return (
    courses.find(
      (c) =>
        c.id === decoded ||
        c.docId === decoded ||
        c.id.toLowerCase() === decoded.toLowerCase()
    ) ?? null
  );
}

export async function getSliderBannersServer(): Promise<SliderBanner[]> {
  const docs = await fetchCollection("slider");
  return docs.map(({ docId, data }) => ({
    docId,
    name: String(data.name ?? "كورس جديد"),
    image: String(data.image ?? ""),
    querySearch: String(data.QuerySearch ?? ""),
  }));
}

export async function getTrendingServer(): Promise<TrendingItem[]> {
  const docs = await fetchCollection("slideritem");
  const items = docs.map(({ docId, data }) => ({
    docId,
    name: String(data.name ?? "تصنيف"),
    value: Number(data.value ?? data.viewers ?? 0) || 0,
  }));
  items.sort((a, b) => b.value - a.value);
  return items;
}

export async function getFrameworksServer(): Promise<TrackPackage[]> {
  const docs = await fetchCollection("framework");
  return docs.map(({ docId, data }) => ({
    docId,
    id: String(data.id ?? docId),
    name: String(data.name ?? "مسار مميز"),
    description: String(data.description ?? "تصفح هذا المسار المميز"),
    image: String(data.image ?? ""),
    price: String(data.price ?? data.Price ?? "0").trim(),
    instructorImage: String(data.instructor_image ?? data.avatar ?? "").trim(),
    color: String(data.color ?? data.card_color ?? data.image_color ?? "").trim(),
    value: String(data.value ?? data.viewers ?? "0").trim(),
  }));
}
