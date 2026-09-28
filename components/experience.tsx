import { experience, experienceIntro } from "@/lib/content";
import { Tx } from "./tx";

export function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">
              {experienceIntro.index} — <Tx text={experienceIntro.label} />
            </p>
            <h2 id="experience-title" className="section-title mt-4">
              <Tx text={experienceIntro.title} />
            </h2>
            <p className="mt-4 max-w-sm" style={{ color: "var(--muted)" }}>
              <Tx text={experienceIntro.lede} />
            </p>
          </div>
          <ol className="timeline lg:col-span-8">
            {experience.map((item) => (
              <li key={`${item.org}-${item.period}`} className="relative pb-8 pl-8 last:pb-0">
                <span
                  className="absolute top-2 left-0 h-2.5 w-2.5 rounded-full border-2"
                  style={{ background: "var(--bg)", borderColor: "var(--accent)" }}
                  aria-hidden="true"
                />
                <div className="grid gap-1 md:grid-cols-[minmax(0,1fr)_auto] md:gap-x-8">
                  <div>
                    <p className="font-semibold">{item.org}</p>
                    <p style={{ color: "var(--muted)" }}>
                      <Tx text={item.role} />
                    </p>
                  </div>
                  <p
                    className="text-sm whitespace-nowrap tabular-nums md:min-w-[14.5rem] md:pt-0.5 md:text-right"
                    style={{ color: "var(--muted)" }}
                  >
                    <time>{item.period}</time>
                  </p>
                  <p className="text-[15px] md:col-span-2" style={{ color: "var(--muted)" }}>
                    <Tx text={item.detail} />
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
