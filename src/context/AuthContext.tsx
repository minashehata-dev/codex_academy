"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { User, onAuthStateChanged, signOut as fbSignOut } from "firebase/auth";
import {
  collection,
  doc,
  onSnapshot,
  query,
  where,
  getDoc,
  setDoc,
  deleteDoc,
  serverTimestamp,
} from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { UserProfileData } from "@/lib/types";

interface AuthContextValue {
  user: User | null;
  profile: UserProfileData | null;
  subscribedIds: Set<string>;
  favoriteIds: Set<string>;
  loading: boolean;
  toggleFavorite: (courseId: string) => Promise<{ ok: boolean; message: string }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue>({
  user: null,
  profile: null,
  subscribedIds: new Set(),
  favoriteIds: new Set(),
  loading: true,
  toggleFavorite: async () => ({ ok: false, message: "" }),
  signOut: async () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfileData | null>(null);
  const [subscribedIds, setSubscribedIds] = useState<Set<string>>(new Set());
  const [favoriteIds, setFavoriteIds] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let unsubUser: (() => void) | null = null;
    let unsubLevel: (() => void) | null = null;
    let unsubSub: (() => void) | null = null;
    let unsubFav: (() => void) | null = null;

    const unsubAuth = onAuthStateChanged(auth, (currentUser) => {
      unsubUser?.();
      unsubLevel?.();
      unsubSub?.();
      unsubFav?.();

      setUser(currentUser);

      if (!currentUser) {
        setProfile(null);
        setSubscribedIds(new Set());
        setFavoriteIds(new Set());
        setLoading(false);
        return;
      }

      const uid = currentUser.uid;
      let baseProfile: UserProfileData = {
        uid,
        email: currentUser.email ?? "",
        displayName: currentUser.displayName ?? "طالب كوديكس",
        photoURL: currentUser.photoURL ?? "",
        price: 0,
        points: 0,
        watchedCount: 0,
      };
      setProfile(baseProfile);

      unsubUser = onSnapshot(doc(db, "users", uid), (snap) => {
        if (snap.exists()) {
          const d = snap.data();
          baseProfile = {
            ...baseProfile,
            displayName: String(d.displayName ?? d.name ?? baseProfile.displayName),
            email: String(d.email ?? baseProfile.email),
            photoURL: String(d.photoURL ?? baseProfile.photoURL),
            price: Number(d.price ?? 0) || 0,
          };
          setProfile({ ...baseProfile });
        }
      });

      unsubLevel = onSnapshot(doc(db, "LevelProgress", uid), (snap) => {
        if (snap.exists()) {
          const d = snap.data();
          const watched = Array.isArray(d.watchedVideos) ? d.watchedVideos.length : 0;
          baseProfile = {
            ...baseProfile,
            points: Number(d.points ?? 0) || 0,
            watchedCount: watched,
          };
          setProfile({ ...baseProfile });
        }
      });

      unsubSub = onSnapshot(
        query(collection(db, "subcourse"), where("uid", "==", uid)),
        (snap) => {
          const next = new Set<string>();
          for (const d of snap.docs) {
            const data = d.data();
            const idVal = data.id ? String(data.id).trim() : "";
            const courseIdVal = data.courseId ? String(data.courseId).trim() : "";
            if (idVal) next.add(idVal);
            if (courseIdVal) next.add(courseIdVal);
            const rawDocId = d.id.trim();
            if (rawDocId.includes("_")) {
              const parts = rawDocId.split("_");
              const extracted = rawDocId.substring(parts[0].length + 1).trim();
              if (extracted) next.add(extracted);
            } else if (rawDocId) {
              next.add(rawDocId);
            }
          }
          setSubscribedIds(next);
        }
      );

      unsubFav = onSnapshot(
        query(collection(db, "favorites"), where("uid", "==", uid)),
        (snap) => {
          const next = new Set<string>();
          for (const d of snap.docs) {
            const data = d.data();
            if (data.courseId) next.add(String(data.courseId).trim());
          }
          setFavoriteIds(next);
        }
      );

      setLoading(false);
    });

    return () => {
      unsubAuth();
      unsubUser?.();
      unsubLevel?.();
      unsubSub?.();
      unsubFav?.();
    };
  }, []);

  const toggleFavorite = useCallback(
    async (courseId: string): Promise<{ ok: boolean; message: string }> => {
      if (!user) {
        return { ok: false, message: "الرجاء تسجيل الدخول أولاً لإضافة الكورس للمفضلة" };
      }
      const ref = doc(db, "favorites", `${user.uid}_${courseId}`);
      try {
        const existing = await getDoc(ref);
        if (existing.exists()) {
          await deleteDoc(ref);
          return { ok: true, message: "تمت إزالة الكورس من المفضلة" };
        }
        await setDoc(ref, {
          uid: user.uid,
          courseId,
          createdAt: serverTimestamp(),
        });
        return { ok: true, message: "تمت إضافة الكورس إلى المفضلة" };
      } catch {
        return { ok: false, message: "حدث خطأ أثناء تحديث المفضلة" };
      }
    },
    [user]
  );

  const signOut = useCallback(async () => {
    await fbSignOut(auth);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        subscribedIds,
        favoriteIds,
        loading,
        toggleFavorite,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
