import useReveal from "../../hooks/useReveal";
import TechnologyBadge from "../TechnologyBadge/TechnologyBadge";
import { skillGroups } from "../../data/skills";
import "./Skills.css";

const focusGroups = [
  { category: "Backend & data", names: ["Python", "FastAPI", "PostgreSQL", "PHP", "Laravel", "MySQL"] },
  { category: "Interfaces & delivery", names: ["JavaScript", "React", "Git", "Docker", "Postman", "Firebase"] },
];
const focusedNames = new Set(focusGroups.flatMap((group) => group.names));
const skillsByName = new Map(skillGroups.flatMap((group) => group.items).map((item) => [item.name, item]));
const additionalGroups = skillGroups
  .map((group) => ({ ...group, items: group.items.filter((item) => !focusedNames.has(item.name)) }))
  .filter((group) => group.items.length);

export default function Skills() {
  const revealRef = useReveal();

  return (
    <section id="skills" className="section skills">
      <div className="container">
        <p className="section-label">03 / toolkit</p>
        <h2 className="section-heading">A focused toolkit.</h2>
        <div className="skills__content reveal" ref={revealRef}>
          <div className="skills__focus" aria-label="Core toolkit">
            {focusGroups.map((group) => (
              <div className="skills__group" key={group.category}>
                <h3 className="skills__group-title">{group.category}</h3>
                <div className="skills__badges">
                  {group.names.map((name) => <TechnologyBadge key={name} name={name} icon={skillsByName.get(name)?.icon} />)}
                </div>
              </div>
            ))}
          </div>
          <div className="skills__additional" aria-label="Additional toolkit">
            <p className="skills__caption">Also in my toolkit</p>
            <div className="skills__groups">
              {additionalGroups.map((group) => (
                <div className="skills__group" key={group.category}>
                  <h3 className="skills__group-title">{group.category === "Development Tools & Environments" ? "Tools & environments" : group.category}</h3>
                  <div className="skills__badges">
                    {group.items.map((item) => <TechnologyBadge key={item.name} name={item.name} icon={item.icon} size="sm" />)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
