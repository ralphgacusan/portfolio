import { Link } from "react-router-dom";
import useReveal from "../../hooks/useReveal";
import {
  experience,
  education,
  achievements,
  certifications,
} from "../../data/experience";
import "./Experience.css";

function Timeline({ items, tag, category }) {
  const ref = useReveal();
  return (
    <div className="timeline reveal" ref={ref}>
      {items.map((item) => (
        <Link className="timeline__item" key={item.id} to={`/${category}/${item.id}`}>
          <div className="timeline__meta">
            <span className="timeline__period">{item.period}</span>
            <span className="timeline__tag">{tag}</span>
          </div>
          <div className="timeline__content">
            <h3 className="timeline__role">{item.role}</h3>
            <p className="timeline__org">{item.org}</p>
            <p className="timeline__desc">{item.description}</p>
            <span className="entry-read-more">Read story →</span>
          </div>
        </Link>
      ))}
    </div>
  );
}

export default function Experience() {
  const achievementsRef = useReveal();
  const certsRef = useReveal();

  return (
    <>
      {/* Experience: 100vh */}
      <section id="experience" className="section section--screen">
        <div className="container">
          <p className="section-label">~/experience</p>
          <h2 className="section-heading">Experience.</h2>
          <Timeline items={experience} tag="Work" category="experience" />
        </div>
      </section>

      {/* Education: 100vh */}
      <section id="education" className="section section--screen">
        <div className="container">
          <p className="section-label">~/education</p>
          <h2 className="section-heading">Education.</h2>
          <Timeline items={education} tag="Education" category="education" />
        </div>
      </section>

      {/* Achievements: 100vh, image cards */}
      <section id="achievements" className="section section--screen">
        <div className="container">
          <p className="section-label">~/achievements</p>
          <h2 className="section-heading">Achievements.</h2>

          <div className="achievement-grid reveal" ref={achievementsRef}>
            {achievements.map((a) => (
              <article className="achievement-card" key={a.id}>
                <div className="achievement-card__thumb">
                  {a.image ? (
                    <img src={a.image} alt={a.imageAlt || `${a.title} proof`} loading="lazy" />
                  ) : (
                    <span aria-hidden="true">★</span>
                  )}
                </div>
                <Link className="achievement-card__body" to={`/achievements/${a.id}`}>
                  <h3 className="achievement-card__title">{a.title}</h3>
                  <p className="achievement-card__period">{a.period}</p>
                  {a.description && (
                    <p className="achievement-card__desc">{a.description}</p>
                  )}
                  <span className="entry-read-more">Read story →</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications: 100vh */}
      <section id="certifications" className="section section--screen">
        <div className="container">
          <p className="section-label">~/certifications</p>
          <h2 className="section-heading">Certifications.</h2>

          <div className="cert-grid reveal" ref={certsRef}>
            {certifications.map((c) => (
              <article className="cert-card" key={c.id}>
                <div className="cert-card__badge">
                  {c.badge ? (
                    <img src={c.badge} alt={`${c.name} badge`} loading="lazy" />
                  ) : (
                    <span aria-hidden="true">★</span>
                  )}
                </div>
                <div className="cert-card__body">
                  <h4 className="cert-card__name"><Link to={`/certifications/${c.id}`}>{c.name}</Link></h4>
                  <p className="cert-card__date">{c.date}</p>
                </div>
                <div className="cert-card__actions">
                  <Link className="cert-card__story" to={`/certifications/${c.id}`}>Read story →</Link>
                  {c.verifyUrl && (
                    <a className="cert-card__verify" href={c.verifyUrl} target="_blank" rel="noopener noreferrer">
                      Verify ↗
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}