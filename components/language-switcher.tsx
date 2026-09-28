"use client";

import { useLayoutEffect } from "react";
import { ui } from "@/lib/content";
import { applyLanguage, useLocalized, usePortfolioLanguage } from "./use-language";

export function LanguageSwitcher() {
  const lang = usePortfolioLanguage();
  const groupLabel = useLocalized(ui.language);
  const englishLabel = useLocalized(ui.switchToEnglish);
  const indonesianLabel = useLocalized(ui.switchToIndonesian);

  useLayoutEffect(() => {
    const stored = localStorage.getItem("portfolio-language");
    applyLanguage(stored === "id" ? "id" : "en");
  }, []);

  return (
    <div className="lang-switcher" role="group" aria-label={groupLabel}>
      <button
        type="button"
        className="lang-switch lang-switch-en"
        aria-pressed={lang === "en"}
        aria-label={englishLabel}
        onClick={() => applyLanguage("en")}
      >
        EN
      </button>
      <button
        type="button"
        className="lang-switch lang-switch-id"
        aria-pressed={lang === "id"}
        aria-label={indonesianLabel}
        onClick={() => applyLanguage("id")}
      >
        ID
      </button>
    </div>
  );
}
