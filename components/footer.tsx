"use client";

import { navItems, profile, ui } from "@/lib/content";
import { Tx } from "./tx";
import { useLocalized } from "./use-language";

export function Footer() {
  const footerNav = useLocalized(ui.footerNav);

  return (
    <footer className="border-t" style={{ borderColor: "var(--border)" }}>
      <div className="shell grid gap-10 py-12 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <p className="text-[22px] font-semibold tracking-tight">KL</p>
          <p className="mt-3 font-medium">{profile.name}</p>
          <p className="text-sm" style={{ color: "var(--muted)" }}>
            <Tx text={ui.studentLine} /> {profile.school}
          </p>
        </div>
        <nav aria-label={footerNav} className="flex flex-col gap-2">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href.startsWith("#") ? `/${item.href}` : item.href}
              className="text-sm no-underline"
              style={{ color: "var(--muted)" }}
            >
              <Tx text={item.label} />
            </a>
          ))}
        </nav>
        <div className="flex flex-col gap-2 text-sm">
          <a href={profile.github} className="no-underline" style={{ color: "var(--muted)" }} target="_blank" rel="noreferrer">
            <Tx text={ui.github} />
          </a>
          {profile.linkedin ? (
            <a href={profile.linkedin} className="no-underline" style={{ color: "var(--muted)" }} target="_blank" rel="noreferrer">
              <Tx text={ui.linkedin} />
            </a>
          ) : null}
          <a href={`mailto:${profile.email}`} className="no-underline" style={{ color: "var(--muted)" }}>
            <Tx text={ui.email} />
          </a>
        </div>
      </div>
      <div className="shell border-t py-5 text-sm" style={{ borderColor: "var(--border)", color: "var(--muted)" }}>
        © 2026 Kenji Lawrence
      </div>
    </footer>
  );
}
