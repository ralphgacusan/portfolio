import { Link } from "react-router-dom";
import useReveal from "../../hooks/useReveal";
import {
  achievements,
  certifications,
} from "../../data/experience";
import "./Experience.css";

export function Timeline({ items, tag, category, compact = false }) {
  const ref = useReveal();
  return (
    <div className="timeline reveal" ref={ref}>
      {items.map((item) => (
        <Link className="timeline__item" key={item.id} to={`/${category}/${item.id}`}>
          <div className="timeline__meta">
            <span className="timeline__period">{compact ? item.period.replace("January", "Jan").replace("August", "Aug").replace("June", "Jun") : item.period}</span>
            <span className="timeline__tag">{tag}</span>
          </div>
          <div className="timeline__content">
            <h4 className="timeline__role">{compact ? item.role.replace("Freelance Full-Stack Software Engineer", "Freelance engineer") : item.role}</h4>
            <p className="timeline__org">{compact && category === "education" ? "TIP Quezon City" : item.org}</p>
            {!compact && <p className="timeline__desc">{item.description}</p>}
            <span className="entry-read-more">Details ↗</span>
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
    <div className="recognition" role="group" aria-label="Recognition">
      <section id="achievements" className="section recognition__screen" aria-labelledby="achievements-heading">
        <div className="container">
          <div className="recognition__head">
            <div><p className="section-label">04 / recognition · 01</p><h2 id="achievements-heading" className="section-heading">Achievements.</h2></div>
            <a href="#certifications" className="recognition__next">Certifications <span aria-hidden="true">↓</span></a>
          </div>

          <div className="achievement-grid reveal" ref={achievementsRef}>
            {achievements.map((a) => (
              <Link className="achievement-card" key={a.id} to={`/achievements/${a.id}`} aria-labelledby={`achievement-title-${a.id}`}>
                <div className="achievement-card__thumb">
                  {a.image ? (
                    <img src={a.image} alt={a.imageAlt || `${a.title} proof`} loading="lazy" />
                  ) : (
                    <span aria-hidden="true">★</span>
                  )}
                </div>
                <div className="achievement-card__body">
                  <h3 className="achievement-card__title" id={`achievement-title-${a.id}`}>{a.title}</h3>
                  <p className="achievement-card__period">{a.period}</p>
                  {a.description && (
                    <p className="achievement-card__desc">{a.description}</p>
                  )}
                  <span className="entry-read-more">Details ↗</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section id="certifications" className="section recognition__screen" aria-labelledby="certifications-heading">
        <div className="container">
          <div className="recognition__head">
            <div><p className="section-label">04 / recognition · 02</p><h2 id="certifications-heading" className="section-heading">Certifications.</h2></div>
            <a href="#achievements" className="recognition__next">Achievements <span aria-hidden="true">↑</span></a>
          </div>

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
                  <h3 className="cert-card__name"><Link className="cert-card__primary-link" to={`/certifications/${c.id}`} aria-label={`${c.name}: view credential`}>{c.name}</Link></h3>
                  <p className="cert-card__date">{c.date}</p>
                </div>
                <div className="cert-card__actions">
                  <span className="cert-card__story" aria-hidden="true">Details <span className="cert-card__arrow">↗</span></span>
                  {c.verifyUrl && (
                    <a className="cert-card__verify" href={c.verifyUrl} target="_blank" rel="noopener noreferrer" aria-label={`Verify ${c.name} with the issuer (opens a new tab)`}>
                      Verify ↗
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}