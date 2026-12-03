import { profile } from "../../../data/profile";
import { useLanguage } from "../../../i18n/LanguageContext";
import "./Skills.css";

export function Skills() {
  const { t } = useLanguage();
  const itemLabels: Partial<Record<string, string>> = t.skills.itemLabels;

  return (
    <section id="skills" className="section" tabIndex={-1}>
      <h2 className="section-title">{t.skills.title}</h2>
      <ul className="skills-list" role="list">
        {profile.skillGroups.map((group) => (
          <li key={group.id} className="skills-group" data-group={group.id}>
            <h3>{t.skills.categories[group.id as keyof typeof t.skills.categories]}</h3>
            <ul className="skills-tags" role="list">
              {group.items.map((skill) => <li className="tag" key={skill}>{itemLabels[skill] ?? skill}</li>)}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}
