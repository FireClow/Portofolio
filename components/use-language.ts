"use client";

import { useLayoutEffect, useState } from "react";
import type { Localized } from "@/lib/content";

export type Lang = "en" | "id";

const STORAGE_KEY = "portfolio-language";
const EVENT = "portfolio-language";

export function readLanguage(): Lang {
  if (typeof document === "undefined") return "en";
  return document.documentElement.lang === "id" || document.documentElement.classList.contains("locale-id")
    ? "id"
    : "en";
}

export function applyLanguage(lang: Lang) {
  const root = document.documentElement;
  root.lang = lang;
  root.classList.toggle("locale-id", lang === "id");
  localStorage.setItem(STORAGE_KEY, lang);
  window.dispatchEvent(new Event(EVENT));
}

export function usePortfolioLanguage(): Lang {
  const [lang, setLang] = useState<Lang>("en");

  useLayoutEffect(() => {
    const sync = () => setLang(readLanguage());
    sync();
    window.addEventListener(EVENT, sync);
    return () => window.removeEventListener(EVENT, sync);
  }, []);

  return lang;
}

export function useLocalized(text: Localized): string {
  const lang = usePortfolioLanguage();
  return text[lang];
}
