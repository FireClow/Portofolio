"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { ui } from "@/lib/content";
import { useLocalized } from "./use-language";

type Theme = "light" | "dark";

function currentTheme(): Theme {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");
  const colorTheme = useLocalized(ui.colorTheme);
  const lightTheme = useLocalized(ui.lightTheme);
  const darkTheme = useLocalized(ui.darkTheme);

  useEffect(() => {
    setTheme(currentTheme());
  }, []);

  function apply(next: Theme) {
    const root = document.documentElement;
    root.classList.toggle("dark", next === "dark");
    root.style.colorScheme = next;
    localStorage.setItem("theme", next);
    setTheme(next);
  }

  return (
    <div
      className="flex h-9 items-center rounded-lg border p-0.5"
      style={{ borderColor: "var(--border)", background: "var(--surface)" }}
      role="group"
      aria-label={colorTheme}
    >
      <button
        type="button"
        aria-pressed={theme === "light"}
        aria-label={lightTheme}
        onClick={() => apply("light")}
        className="theme-option grid h-8 w-8 cursor-pointer place-items-center rounded-md"
      >
        <Sun size={16} strokeWidth={1.75} />
      </button>
      <button
        type="button"
        aria-pressed={theme === "dark"}
        aria-label={darkTheme}
        onClick={() => apply("dark")}
        className="theme-option grid h-8 w-8 cursor-pointer place-items-center rounded-md"
      >
        <Moon size={16} strokeWidth={1.75} />
      </button>
    </div>
  );
}
