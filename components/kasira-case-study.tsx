import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { ui, type Localized, type Project } from "@/lib/content";
import { kasiraStudy, projectPageCopy, type DetailLines, type ProjectDetailCopy } from "@/lib/project-details";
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

export function KasiraCaseStudy({ project, copy }: { project: Project; copy: ProjectDetailCopy }) {
  const stack = copy.stack ?? project.stack;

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
          <p className="mt-3 text-lg font-medium tracking-tight">
            <Tx text={kasiraStudy.tagline} />
          </p>
          {project.live ? (
            <div className="mt-6">
              <a className="btn btn-primary" href={project.live} target="_blank" rel="noreferrer">
                <Tx text={ui.visitSite} />
                <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
          ) : null}
          <Lines lines={copy.about} />

          {project.image && project.imageAlt ? (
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
              <figcaption className="mt-3 text-sm" style={{ color: "var(--muted)" }}>
                <Tx text={kasiraStudy.screenshotCaption} />
              </figcaption>
            </figure>
          ) : null}

          <Section title={projectPageCopy.problem}>
            <Lines lines={kasiraStudy.problem} />
          </Section>

          <Section title={projectPageCopy.solution}>
            <Lines lines={kasiraStudy.solution} />
          </Section>

          <Section title={projectPageCopy.role}>
            <p className="mt-3" style={{ color: "var(--muted)" }}>
              <Tx text={copy.role} />
            </p>
          </Section>

          <Section title={projectPageCopy.features}>
            <p className="mt-3" style={{ color: "var(--muted)" }}>
              <Tx text={kasiraStudy.featuresNote} />
            </p>
            {copy.implemented ? <Bullets lines={copy.implemented} /> : null}
          </Section>

          <Section title={projectPageCopy.architecture}>
            <Lines lines={kasiraStudy.architecture} />
            <ol className="mt-6">
              {kasiraStudy.steps.map((step) => (
                <li key={step.title} className="border-l py-3 pl-4" style={{ borderColor: "var(--border)" }}>
                  <h3 className="text-base font-semibold">{step.title}</h3>
                  <p className="mt-1" style={{ color: "var(--muted)" }}>
                    <Tx text={step.detail} />
                  </p>
                </li>
              ))}
            </ol>
          </Section>

          <Section title={projectPageCopy.challenges}>
            <div className="mt-4 space-y-6">
              {kasiraStudy.challenges.map((item) => (
                <div key={item.title.en}>
                  <h3 className="text-base font-semibold">
                    <Tx text={item.title} />
                  </h3>
                  <p className="mt-1" style={{ color: "var(--muted)" }}>
                    <Tx text={item.body} />
                  </p>
                </div>
              ))}
            </div>
          </Section>

          <Section title={projectPageCopy.testing}>
            <Lines lines={kasiraStudy.testing} />
          </Section>

          <Section title={projectPageCopy.stack}>
            <ul className="mt-4 flex flex-wrap gap-2">
              {stack.map((item) => (
                <li key={item} className="badge">
                  {item}
                </li>
              ))}
            </ul>
          </Section>

          <Section title={projectPageCopy.status}>
            <p className="mt-3" style={{ color: "var(--muted)" }}>
              <Tx text={copy.statusNote} />
            </p>
          </Section>
        </article>
      </div>
    </main>
  );
}
