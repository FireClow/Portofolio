import { about } from "@/lib/content";
import { Tx } from "./tx";

export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="shell">
        <p className="eyebrow">
          {about.index} — <Tx text={about.label} />
        </p>
        <div className="mt-8 grid items-start gap-10 lg:grid-cols-12 lg:gap-8">
          <h2 id="about-title" className="section-title lg:col-span-4">
            <Tx text={about.title} />
          </h2>
          <div className="space-y-4 lg:col-span-4 lg:border-l lg:pl-8" style={{ borderColor: "var(--border)" }}>
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph.en} style={{ color: "var(--muted)" }}>
                <Tx text={paragraph} />
              </p>
            ))}
          </div>
          <dl className="grid gap-3 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
            {about.facts.map((fact) => (
              <div key={fact.label.en} className="border-t pt-3" style={{ borderColor: "var(--border)" }}>
                <dt className="eyebrow">
                  <Tx text={fact.label} />
                </dt>
                <dd className="mt-1 font-medium">
                  <Tx text={fact.title} />
                </dd>
                <dd className="text-sm" style={{ color: "var(--muted)" }}>
                  <Tx text={fact.detail} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
