import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ui, type Project } from "@/lib/content";
import { projectPageCopy } from "@/lib/project-details";
import { LocalizedImage } from "./localized-image";
import { Tx } from "./tx";

function Panel({ project }: { project: Project }) {
  if (project.image && project.imageAlt) {
    return (
      <div
        className="relative z-0 aspect-[16/10] w-full shrink-0 overflow-hidden"
        style={{ background: "var(--surface-2)" }}
      >
        <LocalizedImage
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(min-width: 1280px) 360px, (min-width: 768px) 50vw, 100vw"
          className="card-image"
          style={{
            objectFit: project.imageFit === "contain" ? "contain" : "cover",
            objectPosition: project.imageFit === "contain" ? "center" : "center top",
          }}
        />
      </div>
    );
  }

  const note = project.status ? ui.noPublicRelease : project.github ? ui.sourceOnGithub : null;

  return (
    <div
      className="flex aspect-[16/10] w-full shrink-0 flex-col justify-between p-5"
      style={{ background: "var(--surface-2)", color: "var(--text)" }}
    >
      <p className="eyebrow">
        <Tx text={project.category} />
      </p>
      {note ? (
        <p className="text-sm" style={{ color: "var(--muted)" }}>
          <Tx text={note} />
        </p>
      ) : null}
    </div>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  const links = [
    project.live ? { href: project.live, label: ui.visitSite } : null,
    project.github ? { href: project.github, label: ui.github } : null,
  ].filter((link): link is { href: string; label: typeof ui.visitSite } => link !== null);

  if (links.length === 0) return null;

  return (
    <div className="card-actions mt-4 flex w-fit max-w-full flex-wrap gap-4">
      {links.map((link) => (
        <a
          key={link.href}
          className="inline-flex items-center gap-1 text-sm font-semibold no-underline"
          style={{ color: "var(--accent-ink)" }}
          href={link.href}
          target="_blank"
          rel="noreferrer"
        >
          <Tx text={link.label} />
          <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card relative flex h-full flex-col">
      <Panel project={project} />
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <p className="eyebrow">
            <Tx text={project.category} />
          </p>
          {project.status ? (
            <span className="badge badge-accent">
              <Tx text={project.status} />
            </span>
          ) : null}
        </div>
        <h3 className="mt-2 text-[1.35rem] font-semibold tracking-tight">
          <Link href={`/projects/${project.slug}`} className="card-stretch no-underline" style={{ color: "inherit" }}>
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-[15px]" style={{ color: "var(--muted)" }}>
          <Tx text={project.summary} />
        </p>
        {project.stack.length > 0 ? (
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <li key={item} className="badge">
                {item}
              </li>
            ))}
          </ul>
        ) : null}
        <ProjectLinks project={project} />
        <p className="mt-4 inline-flex items-center gap-1 text-sm font-semibold" style={{ color: "var(--accent-ink)" }}>
          <Tx text={projectPageCopy.view} />
          <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
        </p>
      </div>
    </article>
  );
}
