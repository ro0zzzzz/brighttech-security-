"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Language = "en" | "bn";
export type ThemeMode = "dark" | "light";

interface PreferencesContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
}

const PreferencesContext = createContext<PreferencesContextValue>({
  lang: "en",
  setLang: () => {},
  toggleLang: () => {},
  theme: "dark",
  setTheme: () => {},
  toggleTheme: () => {},
});

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>("bn");
  const [theme, setThemeState] = useState<ThemeMode>("light");

  useEffect(() => {
    try {
      localStorage.removeItem("bts_lang");
      const savedLang = localStorage.getItem("bts_lang_mode");
      if (savedLang === "en" || savedLang === "bn") {
        setLangState(savedLang);
        document.documentElement.lang = savedLang;
      } else {
        document.documentElement.lang = "bn";
      }
      localStorage.removeItem("bts_theme");
      const savedTheme = localStorage.getItem("bts_theme_mode");
      if (savedTheme === "dark" || savedTheme === "light") {
        setThemeState(savedTheme);
        document.documentElement.setAttribute("data-theme", savedTheme);
      } else {
        document.documentElement.setAttribute("data-theme", "light");
      }
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, []);

  function setLang(next: Language) {
    setLangState(next);
    document.documentElement.lang = next;
    try {
      localStorage.setItem("bts_lang_mode", next);
    } catch {
      // Ignore
    }
  }

  function toggleLang() {
    setLang(lang === "en" ? "bn" : "en");
  }

  function setTheme(next: ThemeMode) {
    setThemeState(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("bts_theme_mode", next);
    } catch {
      // Ignore
    }
  }

  function toggleTheme() {
    setTheme(theme === "dark" ? "light" : "dark");
  }

  return (
    <PreferencesContext.Provider
      value={{ lang, setLang, toggleLang, theme, setTheme, toggleTheme }}
    >
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  return useContext(PreferencesContext);
}
