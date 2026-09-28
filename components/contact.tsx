"use client";

import { Github, Instagram, Linkedin, Mail, MessageCircle } from "lucide-react";
import { CvDownload } from "@/components/cv-download";
import { LocalizedImage } from "@/components/localized-image";
import { Tx } from "@/components/tx";
import { useLocalized } from "@/components/use-language";
import { contact, profile, ui } from "@/lib/content";

export function Contact() {
  const githubProfile = useLocalized(ui.githubProfile);
  const linkedinProfile = useLocalized(ui.linkedinProfile);
  const instagramProfile = useLocalized(ui.instagramProfile);
  const whatsappContact = useLocalized(ui.whatsappContact);

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="shell">
        <p className="eyebrow">
          {contact.index} — <Tx text={contact.label} />
        </p>
        <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 id="contact-title" className="section-title">
              <Tx text={contact.titleLead} />
              <br />
              <Tx text={contact.titleRest} />
            </h2>
            <p className="mt-5 max-w-lg" style={{ color: "var(--muted)" }}>
              <Tx text={contact.body} />
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className="btn btn-primary" href={`mailto:${profile.email}`}>
                <Mail size={16} strokeWidth={1.75} aria-hidden="true" />
                <Tx text={ui.sendEmail} />
              </a>
              <a
                className="btn btn-secondary"
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={githubProfile}
              >
                <Github size={16} strokeWidth={1.75} aria-hidden="true" />
                <Tx text={ui.github} />
              </a>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
              <a
                className="link-quiet inline-flex items-center gap-2"
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={linkedinProfile}
              >
                <Linkedin size={16} strokeWidth={1.75} aria-hidden="true" />
                <Tx text={ui.linkedin} />
              </a>
              <a
                className="link-quiet inline-flex items-center gap-2"
                href={contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={instagramProfile}
              >
                <Instagram size={16} strokeWidth={1.75} aria-hidden="true" />
                <Tx text={ui.instagram} />
              </a>
              <a
                className="link-quiet inline-flex items-center gap-2"
                href={contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={whatsappContact}
              >
                <MessageCircle size={16} strokeWidth={1.75} aria-hidden="true" />
                <Tx text={ui.whatsapp} />
              </a>
              <CvDownload variant="link" />
            </div>
          </div>
          <figure className="lg:col-span-4 lg:col-start-9">
            <div
              className="relative aspect-[4/3] overflow-hidden border"
              style={{ borderRadius: 18, borderColor: "var(--border)", boxShadow: "var(--shadow)" }}
            >
              <LocalizedImage
                src="/detail.jpg"
                alt={contact.detailAlt}
                fill
                sizes="(min-width: 1024px) 360px, 90vw"
                className="object-cover"
                style={{ objectPosition: "center bottom" }}
              />
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
