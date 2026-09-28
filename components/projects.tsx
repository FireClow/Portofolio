import { projects } from "@/lib/content";
import { FeaturedProject } from "./featured-project";
import { ProjectCard } from "./project-card";

export function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="shell">
        <div className="grid gap-4 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <p className="eyebrow">02 — Projects</p>
            <h2 id="projects-title" className="section-title mt-4">
              Selected work.
            </h2>
          </div>
          <p className="max-w-md lg:col-span-6 lg:col-start-7" style={{ color: "var(--muted)" }}>
            Sharp Point Bali is the main piece: a finished company website. The rest show range across NLP, computer vision, and product work.
          </p>
        </div>

        <div className="mt-14">
          <FeaturedProject />
        </div>

        <div className="mt-16 border-t pt-12" style={{ borderColor: "var(--border)" }}>
          <h3 className="text-2xl font-semibold tracking-tight">Other projects.</h3>
          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
