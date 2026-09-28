import { ArrowRight, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { CvDownload } from "@/components/cv-download";
import { LocalizedImage } from "@/components/localized-image";
import { Tx } from "@/components/tx";
import { hero, profile, ui } from "@/lib/content";

export function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-name">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="shell relative">
        <div className="hero-layout">
          <div className="rise" style={{ gridArea: "copy" }}>
            <p className="eyebrow">
              <Tx text={hero.eyebrow} />
            </p>
            <h1 id="hero-name" className="display mt-4">
              {profile.firstName}
              <br />
              {profile.lastName}
            </h1>
            <p className="mt-6 max-w-xl text-xl leading-snug font-medium" style={{ letterSpacing: "-0.02em" }}>
              <Tx text={hero.headline} />
            </p>
            <p className="mt-4 max-w-xl text-[17px]" style={{ color: "var(--muted)" }}>
              <Tx text={hero.summary} />
            </p>
          </div>

          <figure className="rise" style={{ gridArea: "photo", animationDelay: "80ms" }}>
            <div className="hero-photo relative mx-auto w-full">
              <div
                className="relative overflow-hidden border"
                style={{
                  aspectRatio: "4 / 5",
                  borderRadius: 20,
                  borderColor: "var(--border)",
                  boxShadow: "var(--shadow)",
                }}
              >
                <LocalizedImage
                  src="/portrait.jpg"
                  alt={hero.portraitAlt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 420px, 90vw"
                  className="object-cover"
                  style={{ objectPosition: "center 18%" }}
                />
              </div>
              <div
                className="absolute bottom-4 left-4 flex items-center gap-2 rounded-xl border px-3 py-2 text-sm"
                style={{
                  background: "color-mix(in srgb, var(--surface) 92%, transparent)",
                  borderColor: "var(--border)",
                  color: "var(--text)",
                }}
              >
                <MapPin size={15} strokeWidth={1.75} aria-hidden="true" />
                <span>{profile.location}</span>
              </div>
            </div>
          </figure>

          <div className="hero-actions rise" style={{ gridArea: "actions", animationDelay: "120ms" }}>
            <div className="flex flex-wrap gap-3">
              <a className="btn btn-primary" href="#projects">
                <Tx text={ui.viewWork} />
                <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
              </a>
              <CvDownload variant="button" />
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
              <a className="link-quiet inline-flex items-center gap-2" href={profile.github} target="_blank" rel="noreferrer">
                <Github size={16} strokeWidth={1.75} aria-hidden="true" />
                <Tx text={ui.github} />
              </a>
              {profile.linkedin ? (
                <a className="link-quiet inline-flex items-center gap-2" href={profile.linkedin} target="_blank" rel="noreferrer">
                  <Linkedin size={16} strokeWidth={1.75} aria-hidden="true" />
                  <Tx text={ui.linkedin} />
                </a>
              ) : null}
              <a className="link-quiet inline-flex items-center gap-2" href={`mailto:${profile.email}`}>
                <Mail size={16} strokeWidth={1.75} aria-hidden="true" />
                <Tx text={ui.email} />
              </a>
              <span className="inline-flex items-center gap-2 text-sm" style={{ color: "var(--muted)" }}>
                <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ background: "var(--accent)" }} aria-hidden="true" />
                <Tx text={profile.availability} />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
