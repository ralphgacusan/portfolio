import useReveal from "../../hooks/useReveal";
import { profile } from "../../data/portfolio";
import { Timeline } from "../Experience/Experience";
import { experience, education } from "../../data/experience";
import "./About.css";

export default function About() {
  const revealRef = useReveal();

  return (
    <section id="about" className="section about">
      <div className="container about__inner">
        <div className="about__label-col">
          <p className="section-label">02 / background</p>
          <h2 className="section-heading">Backend focus.
Full-stack range.</h2>
        </div>

        <div className="about__text-col reveal" ref={revealRef}>
          {profile.about.map((paragraph, i) => (
            <p key={i} className="about__paragraph">
              {paragraph}
            </p>
          ))}
          <div className="about__journey">
            <div id="experience"><h3 className="about__subheading">Experience</h3><Timeline items={experience} tag="Work" category="experience" compact /></div>
            <div id="education"><h3 className="about__subheading">Education</h3><Timeline items={education} tag="Education" category="education" compact /></div>
          </div>
        </div>
      </div>
    </section>
  );
}
