import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { ui, type Localized, type Project } from "@/lib/content";
import { projectPageCopy, type DetailLines, type ProjectDetailCopy } from "@/lib/project-details";
import { LocalizedImage } from "./localized-image";
import { Tx } from "./tx";

function Lines({ lines }: { lines: DetailLines }) {
  return lines.en.map((line, index) => (
    <p key={line} className="mt-3" style={{ color: "var(--muted)" }}>
      <Tx text={{ en: line, id: lines.id[index] ?? line }} />
    </p>
  ));
}

function Bullets({ lines }: { lines: DetailLines }) {
  return (
    <ul className="mt-3 list-disc space-y-2 pl-5" style={{ color: "var(--muted)" }}>
      {lines.en.map((line, index) => (
        <li key={line}>
          <Tx text={{ en: line, id: lines.id[index] ?? line }} />
        </li>
      ))}
    </ul>
  );
}

function Section({ title, children }: { title: Localized; children: ReactNode }) {
  return (
    <section className="mt-10 border-t pt-8" style={{ borderColor: "var(--border)" }}>
      <h2 className="text-xl font-semibold tracking-tight">
        <Tx text={title} />
      </h2>
      {children}
    </section>
  );
}

function ProjectVisual({ project }: { project: Project }) {
  if (project.image && project.imageAlt) {
    return (
      <figure className="mt-8">
        <div
          className="relative aspect-[16/10] overflow-hidden border"
          style={{
            borderRadius: 18,
            borderColor: "var(--border)",
            background: "var(--surface)",
          }}
        >
          <LocalizedImage
            src={project.image}
            alt={project.imageAlt}
            fill
            sizes="(min-width: 768px) 768px, 100vw"
            className="object-contain"
          />
        </div>
      </figure>
    );
  }

  const note = project.status ? ui.noPublicRelease : project.github ? ui.sourceOnGithub : null;

  return (
    <div
      className="mt-8 flex min-h-36 flex-col justify-end border p-5"
      style={{
        borderRadius: 18,
        borderColor: "var(--border)",
        background: "var(--surface-2)",
      }}
    >
      <p className="eyebrow">
        <Tx text={project.category} />
      </p>
      {note ? (
        <p className="mt-2 text-sm" style={{ color: "var(--muted)" }}>
          <Tx text={note} />
        </p>
      ) : null}
    </div>
  );
}

export function ProjectDetail({ project, copy }: { project: Project; copy: ProjectDetailCopy }) {
  const stack = copy.stack ?? project.stack;
  const links = [
    project.live ? { href: project.live, label: ui.visitSite, primary: true } : null,
    project.github ? { href: project.github, label: ui.github, primary: false } : null,
  ].filter((link): link is { href: string; label: Localized; primary: boolean } => link !== null);

  return (
    <main id="main" className="project-detail">
      <div className="shell">
        <article className="max-w-3xl min-w-0">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-1.5 text-sm font-semibold no-underline"
            style={{ color: "var(--accent-ink)" }}
          >
            <ArrowLeft size={16} strokeWidth={1.75} aria-hidden="true" />
            <Tx text={projectPageCopy.back} />
          </Link>

          <p className="eyebrow mt-8">
            <Tx text={project.category} />
          </p>
          <h1 className="project-title mt-3">{project.title}</h1>
          <p className="mt-4" style={{ color: "var(--muted)" }}>
            <Tx text={project.summary} />
          </p>

          {links.length > 0 ? (
            <div className="mt-6 flex flex-wrap gap-3">
              {links.map((link) => (
                <a
                  key={link.href}
                  className={link.primary ? "btn btn-primary" : "btn btn-secondary"}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Tx text={link.label} />
                  <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
                </a>
              ))}
            </div>
          ) : null}

          <ProjectVisual project={project} />

          <Section title={projectPageCopy.about}>
            <Lines lines={copy.about} />
          </Section>

          <Section title={projectPageCopy.role}>
            <p className="mt-3" style={{ color: "var(--muted)" }}>
              <Tx text={copy.role} />
            </p>
            {copy.team ? (
              <div className="mt-6">
                <h3 className="text-base font-semibold">
                  <Tx text={projectPageCopy.team} />
                </h3>
                <p className="mt-2" style={{ color: "var(--muted)" }}>
                  <Tx text={copy.team} />
                </p>
              </div>
            ) : null}
            {copy.contribution ? (
              <div className="mt-6">
                <h3 className="text-base font-semibold">
                  <Tx text={projectPageCopy.contribution} />
                </h3>
                <p className="mt-2" style={{ color: "var(--muted)" }}>
                  <Tx text={copy.contribution} />
                </p>
              </div>
            ) : null}
          </Section>

          <Section title={projectPageCopy.stack}>
            {stack.length > 0 ? (
              <ul className="mt-4 flex flex-wrap gap-2">
                {stack.map((item) => (
                  <li key={item} className="badge">
                    {item}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3" style={{ color: "var(--muted)" }}>
                <Tx text={projectPageCopy.stackMissing} />
              </p>
            )}
          </Section>

          {copy.workedOn || copy.implemented || copy.planned ? (
            <Section title={projectPageCopy.workedOn}>
              {copy.workedOn ? <Bullets lines={copy.workedOn} /> : null}
              {copy.implemented ? (
                <div className="mt-6">
                  <h3 className="text-base font-semibold">
                    <Tx text={projectPageCopy.implemented} />
                  </h3>
                  <Bullets lines={copy.implemented} />
                </div>
              ) : null}
              {copy.planned ? (
                <div className="mt-6">
                  <h3 className="text-base font-semibold">
                    <Tx text={projectPageCopy.planned} />
                  </h3>
                  <Bullets lines={copy.planned} />
                </div>
              ) : null}
            </Section>
          ) : null}

          <Section title={projectPageCopy.status}>
            <p className="mt-4">
              <span className="badge badge-accent">
                <Tx text={copy.status} />
              </span>
            </p>
            <p className="mt-3" style={{ color: "var(--muted)" }}>
              <Tx text={copy.statusNote} />
            </p>
          </Section>
        </article>
      </div>
    </main>
  );
}
