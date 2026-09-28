import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { featuredNotes, featuredProject } from "@/lib/content";

export function FeaturedProject() {
  return (
    <article className="grid items-center gap-10 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <p className="eyebrow">Featured project</p>
        <h3 className="project-title mt-3">{featuredProject.title}</h3>
        <p className="mt-4" style={{ color: "var(--muted)" }}>
          {featuredProject.summary}
        </p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {featuredProject.stack.map((item) => (
            <li key={item} className="badge">
              {item}
            </li>
          ))}
        </ul>
        <div id="sharp-point-case" className="mt-6 border-t pt-5" style={{ borderColor: "var(--border)" }}>
          <p className="eyebrow">What I worked on</p>
          <ul className="mt-3 space-y-2" style={{ color: "var(--muted)" }}>
            {featuredNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>
        {featuredProject.live ? (
          <div className="mt-6">
            <a className="btn btn-primary" href={featuredProject.live} target="_blank" rel="noreferrer">
              Visit Website
              <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>
        ) : null}
      </div>

      <div className="lg:col-span-7">
        <div
          className="relative aspect-[16/10] overflow-hidden border"
          style={{
            borderRadius: 18,
            borderColor: "var(--border)",
            background: "var(--surface)",
            boxShadow: "var(--shadow)",
          }}
        >
          <Image
            src={featuredProject.image ?? "/sharp-point.jpg"}
            alt={featuredProject.imageAlt ?? ""}
            fill
            sizes="(min-width: 1024px) 680px, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </article>
  );
}
