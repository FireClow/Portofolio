import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import type { Project } from "@/lib/content";

function Panel({ project }: { project: Project }) {
  if (project.image) {
    return (
      <div className="relative aspect-[16/10] overflow-hidden" style={{ background: "var(--surface-2)" }}>
        <Image
          src={project.image ?? ""}
          alt={project.imageAlt ?? ""}
          fill
          sizes="(min-width: 1280px) 360px, (min-width: 768px) 50vw, 100vw"
          className={
            project.imageFit === "contain"
              ? "card-image object-contain"
              : "card-image object-cover object-top"
          }
        />
      </div>
    );
  }

  return (
    <div
      className="flex aspect-[16/10] flex-col justify-between p-5"
      style={{ background: "var(--surface-2)", color: "var(--text)" }}
    >
      <p className="eyebrow">{project.category}</p>
      <p className="text-sm" style={{ color: "var(--muted)" }}>
        {project.status ? "No public release yet" : "Source on GitHub"}
      </p>
    </div>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  const links = [
    project.live ? { href: project.live, label: "Visit site" } : null,
    project.github ? { href: project.github, label: "GitHub" } : null,
  ].filter((link): link is { href: string; label: string } => link !== null);

  if (links.length === 0) return null;

  return (
    <div className="mt-4 flex flex-wrap gap-4">
      {links.map((link) => (
        <a
          key={link.href}
          className="inline-flex items-center gap-1 text-sm font-semibold no-underline"
          style={{ color: "var(--accent-ink)" }}
          href={link.href}
          target="_blank"
          rel="noreferrer"
        >
          {link.label}
          <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card flex h-full flex-col">
      <Panel project={project} />
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <p className="eyebrow">{project.category}</p>
          {project.status ? <span className="badge badge-accent">{project.status}</span> : null}
        </div>
        <h3 className="mt-2 text-[1.35rem] font-semibold tracking-tight">{project.title}</h3>
        <p className="mt-2 flex-1 text-[15px]" style={{ color: "var(--muted)" }}>
          {project.summary}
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
      </div>
    </article>
  );
}
