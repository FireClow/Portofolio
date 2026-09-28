"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { navItems, ui } from "@/lib/content";
import { LanguageSwitcher } from "./language-switcher";
import { ThemeToggle } from "./theme-toggle";
import { Tx } from "./tx";
import { useLocalized } from "./use-language";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const openMenu = useLocalized(ui.openMenu);
  const closeMenu = useLocalized(ui.closeMenu);
  const primaryNav = useLocalized(ui.primaryNav);
  const mobileNav = useLocalized(ui.mobileNav);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter((node): node is Element => node instanceof Element);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActive(`#${visible.target.id}`);
        }
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: [0.1, 0.25, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className="theme-fade fixed inset-x-0 top-0 z-40"
      style={{
        background: scrolled || open ? "var(--bg)" : "transparent",
        borderBottom: scrolled || open ? "1px solid var(--border)" : "1px solid transparent",
        transition: "background-color 240ms ease, border-color 240ms ease",
      }}
    >
      <div className="shell nav-shell flex items-center justify-between gap-4">
        <Link href="/#home" className="text-[22px] font-semibold tracking-tight no-underline" style={{ color: "var(--text)" }}>
          KL
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label={primaryNav}>
          {navItems.map((item) => {
            const isActive = active === item.href;
            return (
              <a
                key={item.href}
                href={item.href.startsWith("#") ? `/${item.href}` : item.href}
                aria-current={isActive ? "true" : undefined}
                className="text-sm no-underline"
                style={{
                  color: isActive ? "var(--accent)" : "var(--muted)",
                  fontWeight: isActive ? 600 : 500,
                }}
              >
                <Tx text={item.label} />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <ThemeToggle />
          <button
            type="button"
            className="grid h-9 w-9 place-items-center rounded-lg border lg:hidden"
            style={{ borderColor: "var(--border)", color: "var(--text)" }}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? closeMenu : openMenu}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={18} strokeWidth={1.75} /> : <Menu size={18} strokeWidth={1.75} />}
          </button>
        </div>
      </div>

      {open ? (
        <nav id="mobile-nav" className="shell flex flex-col gap-1 pb-5 lg:hidden" aria-label={mobileNav}>
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href.startsWith("#") ? `/${item.href}` : item.href}
              className="rounded-lg px-2 py-3 text-base no-underline"
              style={{ color: "var(--text)" }}
              onClick={() => setOpen(false)}
            >
              <Tx text={item.label} />
            </a>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
