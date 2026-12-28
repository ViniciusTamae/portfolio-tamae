import { useState } from "react";
import { profile } from "../../../data/profile";
import { skillsByCase, type SkillCase } from "../../../data/projects";
import { useLanguage } from "../../../i18n/LanguageContext";
import { SectionTitle } from "../components/SectionTitle";
import "./Skills.css";

const cases = Object.keys(skillsByCase) as SkillCase[];

/** IA e LLMs abre a lista, em destaque; o resto segue a ordem do perfil. */
const groups = [...profile.skillGroups].sort((a, b) => Number(b.id === "ai") - Number(a.id === "ai"));

export function Skills() {
  const { t } = useLanguage();
  const [selected, setSelected] = useState<SkillCase | null>(null);
  const labels: Partial<Record<string, string>> = t.skills.itemLabels;
  const used: readonly string[] = selected ? skillsByCase[selected] : [];

  return (
    <section id="skills" tabIndex={-1}>
      <div className="wrap">
        <SectionTitle>{t.skills.title}</SectionTitle>
        <div className="skill-filter" role="group" aria-label={t.skills.usedIn}>
          <span>{t.skills.usedIn}</span>
          <button type="button" aria-pressed={selected === null} onClick={() => setSelected(null)}>
            {t.skills.all}
          </button>
          {cases.map((id) => (
            <button key={id} type="button" aria-pressed={selected === id} onClick={() => setSelected(id)}>
              {t.skills.cases[id]}
            </button>
          ))}
        </div>
        <dl className={"skill-list" + (selected ? " has-selection" : "")}>
          {groups.map((group) => (
            <div key={group.id} className={group.id === "ai" ? "is-featured" : undefined}>
              <dt>{t.skills.categories[group.id as keyof typeof t.skills.categories]}</dt>
              <dd>
                {group.items.map((skill) => (
                  <span key={skill} className={used.includes(skill) ? "is-on" : undefined}>
                    {labels[skill] ?? skill}{" "}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
