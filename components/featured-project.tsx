import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { featuredCopy, featuredNotes, featuredProject } from "@/lib/content";
import { projectPageCopy } from "@/lib/project-details";
import { LocalizedImage } from "./localized-image";
import { Tx } from "./tx";

export function FeaturedProject() {
  return (
    <article className="project-link-surface relative grid items-center gap-10 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <p className="eyebrow">
          <Tx text={featuredCopy.eyebrow} />
        </p>
        <h3 className="project-title mt-3">
          <Link
            href={`/projects/${featuredProject.slug}`}
            className="card-stretch no-underline"
            style={{ color: "inherit" }}
          >
            {featuredProject.title}
          </Link>
        </h3>
        <p className="mt-4" style={{ color: "var(--muted)" }}>
          <Tx text={featuredProject.summary} />
        </p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {featuredProject.stack.map((item) => (
            <li key={item} className="badge">
              {item}
            </li>
          ))}
        </ul>
        <div id="sharp-point-case" className="mt-6 border-t pt-5" style={{ borderColor: "var(--border)" }}>
          <p className="eyebrow">
            <Tx text={featuredCopy.workedOn} />
          </p>
          <ul className="mt-3 space-y-2" style={{ color: "var(--muted)" }}>
            {featuredNotes.map((note) => (
              <li key={note.en}>
                <Tx text={note} />
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-6 inline-flex items-center gap-1 text-sm font-semibold" style={{ color: "var(--accent-ink)" }}>
          <Tx text={projectPageCopy.view} />
          <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
        </p>
        {featuredProject.live ? (
          <div className="card-actions mt-6 w-fit max-w-full">
            <a className="btn btn-primary" href={featuredProject.live} target="_blank" rel="noreferrer">
              <Tx text={featuredCopy.visit} />
              <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>
        ) : null}
      </div>

      <div className="lg:col-span-7">
        <div
          className="relative z-0 aspect-[16/10] overflow-hidden border"
          style={{
            borderRadius: 18,
            borderColor: "var(--border)",
            background: "var(--surface)",
            boxShadow: "var(--shadow)",
          }}
        >
          <LocalizedImage
            src={featuredProject.image ?? "/sharp-point.png"}
            alt={featuredProject.imageAlt ?? { en: "", id: "" }}
            fill
            sizes="(min-width: 1024px) 680px, 100vw"
            className="object-contain"
          />
        </div>
      </div>
    </article>
  );
}
