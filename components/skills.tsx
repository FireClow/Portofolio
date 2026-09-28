import { skillGroups, skillsIntro } from "@/lib/content";
import { Tx } from "./tx";

export function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="shell">
        <p className="eyebrow">
          {skillsIntro.index} — <Tx text={skillsIntro.label} />
        </p>
        <h2 id="skills-title" className="section-title mt-4 max-w-xl">
          <Tx text={skillsIntro.title} />
        </h2>
        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-6">
          {skillGroups.map((group, index) => (
            <article
              key={group.title.en}
              className={`rounded-[16px] border p-5 ${index < 3 ? "xl:col-span-2" : "xl:col-span-3"}`}
              style={{ background: "var(--surface)", borderColor: "var(--border)" }}
            >
              <h3 className="eyebrow">
                <Tx text={group.title} />
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="badge">
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
