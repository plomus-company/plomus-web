"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { getApps, initializeApp, type FirebaseApp } from "@firebase/app";
import {
  getAnalytics,
  isSupported,
  logEvent,
  type Analytics,
} from "@firebase/analytics";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

const configured = Boolean(
  firebaseConfig.apiKey &&
    firebaseConfig.projectId &&
    firebaseConfig.appId &&
    firebaseConfig.measurementId,
);

let activeAnalytics: Analytics | null = null;

export function recordGameClick(game: string) {
  if (activeAnalytics) logEvent(activeAnalytics, "game_catalog_click", { game });
}

export function FirebaseAnalytics() {
  const pathname = usePathname();
  const analyticsRef = useRef<Analytics | null>(null);
  const initStartedRef = useRef(false);

  useEffect(() => {
    if (!configured || initStartedRef.current) return;
    initStartedRef.current = true;
    let cancelled = false;
    (async () => {
      try {
        const supported = await isSupported();
        if (!supported || cancelled) return;
        const app: FirebaseApp =
          getApps()[0] ??
          initializeApp(firebaseConfig as Record<string, string>);
        analyticsRef.current = getAnalytics(app);
        activeAnalytics = analyticsRef.current;
      } catch {
        // Analytics is observability only — never break the page if init fails.
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const analytics = analyticsRef.current;
    if (!analytics || typeof window === "undefined") return;
    logEvent(analytics, "page_view", {
      page_path: window.location.pathname + window.location.search,
      page_location: window.location.href,
      page_title: document.title,
    });
  }, [pathname]);

  return null;
}
