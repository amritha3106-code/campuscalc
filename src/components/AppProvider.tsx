"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { UNIVERSITIES, UniversityConfig, UniversitySlug } from "@/lib/universities";
import { loadUniversity, saveUniversity } from "@/lib/storage";

interface AppContextValue {
  university: UniversityConfig;
  setUniversitySlug: (slug: UniversitySlug) => void;
  regulationId: string;
  setRegulationId: (id: string) => void;
  dark: boolean;
  toggleDark: () => void;
  hydrated: boolean;
}

const AppContext = createContext<AppContextValue | null>(null);

function extractUniFromPath(pathname: string): UniversitySlug | null {
  const match = pathname.match(/^\/universities\/([^/]+)/);
  if (!match) return null;
  const candidate = match[1];
  const found = UNIVERSITIES.find((u) => u.slug === candidate);
  return found ? found.slug : null;
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const routeUni = extractUniFromPath(pathname);

  const [slug, setSlug] = useState<UniversitySlug>(routeUni ?? "anna-university");
  const [regulationId, setRegulationId] = useState<string>(() => {
    const found = UNIVERSITIES.find((u) => u.slug === (routeUni ?? "anna-university"));
    return found ? found.defaultRegulationId : UNIVERSITIES[0].defaultRegulationId;
  });
  const [dark, setDark] = useState<boolean>(false);
  const [hydrated, setHydrated] = useState(false);

  // Sync university immediately whenever navigating to a dedicated /universities/[slug] route
  useEffect(() => {
    if (routeUni && routeUni !== slug) {
      setSlug(routeUni);
      saveUniversity(routeUni);
      const found = UNIVERSITIES.find((u) => u.slug === routeUni);
      if (found) setRegulationId(found.defaultRegulationId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [routeUni]);

  useEffect(() => {
    if (!routeUni) {
      const savedUni = loadUniversity();
      if (savedUni) {
        setSlug(savedUni);
        const found = UNIVERSITIES.find((u) => u.slug === savedUni);
        if (found) setRegulationId(found.defaultRegulationId);
      }
    }
    try {
      const savedTheme = window.localStorage.getItem("campuscalc_theme_v1");
      if (
        savedTheme === "dark" ||
        (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches)
      ) {
        setDark(true);
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    } catch {
      // ignore
    }
    setHydrated(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setUniversitySlug = (nextSlug: UniversitySlug) => {
    setSlug(nextSlug);
    saveUniversity(nextSlug);
    const found = UNIVERSITIES.find((u) => u.slug === nextSlug);
    if (found) {
      setRegulationId(found.defaultRegulationId);
    }
  };

  const toggleDark = () => {
    setDark((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
      try {
        window.localStorage.setItem("campuscalc_theme_v1", next ? "dark" : "light");
      } catch {
        // ignore
      }
      return next;
    });
  };

  const university =
    UNIVERSITIES.find((u) => u.slug === slug) ?? UNIVERSITIES[0];

  return (
    <AppContext.Provider
      value={{
        university,
        setUniversitySlug,
        regulationId,
        setRegulationId,
        dark,
        toggleDark,
        hydrated,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useAppContext must be used inside AppProvider");
  return ctx;
}
