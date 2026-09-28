import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import Image from "next/image";
import { contact, profile } from "@/lib/content";

export function Contact() {
  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="shell">
        <p className="eyebrow">
          {contact.index} — {contact.label}
        </p>
        <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 id="contact-title" className="section-title">
              {contact.titleLead}
              <br />
              {contact.titleRest}
            </h2>
            <p className="mt-5 max-w-lg" style={{ color: "var(--muted)" }}>
              {contact.body}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className="btn btn-primary" href={`mailto:${profile.email}`}>
                <Mail size={16} strokeWidth={1.75} aria-hidden="true" />
                Send Email
              </a>
              {profile.linkedin ? (
                <a className="btn btn-secondary" href={profile.linkedin} target="_blank" rel="noreferrer">
                  <Linkedin size={16} strokeWidth={1.75} aria-hidden="true" />
                  LinkedIn
                </a>
              ) : null}
              <a className="btn btn-secondary" href={profile.github} target="_blank" rel="noreferrer">
                <Github size={16} strokeWidth={1.75} aria-hidden="true" />
                GitHub
                <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
          </div>
          <figure className="lg:col-span-4 lg:col-start-9">
            <div
              className="relative aspect-[4/3] overflow-hidden border"
              style={{ borderRadius: 18, borderColor: "var(--border)", boxShadow: "var(--shadow)" }}
            >
              <Image
                src="/detail.jpg"
                alt="A closer crop of Kenji Lawrence from the same outdoor portrait."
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
