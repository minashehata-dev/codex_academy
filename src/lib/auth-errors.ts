export function getAuthErrorKey(code: string): string {
  switch (code) {
    case "auth/user-not-found":
    case "auth/invalid-credential":
      return "auth.errInvalidCredential";
    case "auth/wrong-password":
      return "auth.errWrongPassword";
    case "auth/invalid-email":
      return "auth.errInvalidEmail";
    case "auth/user-disabled":
      return "auth.errUserDisabled";
    case "auth/email-already-in-use":
      return "auth.errEmailInUse";
    case "auth/weak-password":
      return "auth.errWeakPassword";
    case "auth/too-many-requests":
      return "auth.errTooManyRequests";
    case "auth/network-request-failed":
      return "auth.errNetwork";
    default:
      return "auth.errGeneric";
  }
}

export function getSmartCourseColor(courseName?: string, customColor?: string): string {
  if (customColor) {
    const clean = customColor.trim().replace("#", "");
    if (clean.length === 6) return `#${clean}`;
    if (clean.length === 8) return `#${clean.slice(2)}`;
  }
  const name = (courseName ?? "").toLowerCase();
  if (name.includes("flutter") || name.includes("فلاتر") || name.includes("dart")) {
    return "#0284C7";
  }
  if (name.includes("python") || name.includes("بايثون")) {
    return "#2563EB";
  }
  if (name.includes("react") || name.includes("رياكت")) {
    return "#06B6D4";
  }
  if (name.includes("node") || name.includes("نود") || name.includes("backend") || name.includes("باك")) {
    return "#059669";
  }
  if (name.includes("js") || name.includes("javascript") || name.includes("جافاسكريبت") || name.includes("web") || name.includes("ويب")) {
    return "#D97706";
  }
  if (name.includes("ai") || name.includes("ذكاء") || name.includes("machine")) {
    return "#8B5CF6";
  }
  if (name.includes("c++") || name.includes("c#") || name.includes("سي بلس") || name.includes("سي شارب")) {
    return "#6366F1";
  }
  if (name.includes("design") || name.includes("ui") || name.includes("ux") || name.includes("تصميم")) {
    return "#EC4899";
  }
  return "#0D9488";
}

export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.minashehata.code.codexacademy";
