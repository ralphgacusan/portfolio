import DetailSection from "../../components/DetailSection/DetailSection";
import ImageButton from "../../components/ImageViewer/ImageViewer";
import EntryNavigation from "../../components/EntryNavigation/EntryNavigation";
import { Link, useParams } from "react-router-dom";
import { experience, education, achievements, certifications } from "../../data/experience";
import "./EntryDetails.css";

const categories = {
  experience: { label: "Experience", items: experience },
  education: { label: "Education", items: education },
  achievements: { label: "Achievements", items: achievements },
  certifications: { label: "Certifications", items: certifications },
};

export default function EntryDetails({ category }) {
  const { entryId } = useParams();
  const { label, items } = categories[category];
  const entry = items.find((item) => item.id === entryId);
  const backLink = <Link className="entry-details__back" to={`/#${category}`}>← Back to {label.toLowerCase()}</Link>;

  if (!entry) {
    return (
      <div className="entry-details container">
        {backLink}
        <p className="section-label">404</p>
        <h1>Entry not found</h1>
        <p>This entry may have been renamed or removed.</p>
      </div>
    );
  }

  const title = entry.title || entry.role || entry.name;
  const cover = entry.image || entry.badge;
  const photos = [
    ...(cover ? [{ src: cover, alt: entry.imageAlt || `${title} certificate` }] : []),
    ...(entry.images || []),
  ];

  return (
    <article className={`entry-details entry-details--${category} container detail-page`} key={entry.id}>
      {backLink}
      <div className={`entry-details__hero ${entry.badge ? "entry-details__hero--with-badge" : ""}`}>
      <header className="entry-details__header">
        <div className="entry-details__eyebrow">
          <p className="section-label">{label}</p>
          <p className="entry-details__meta">{entry.period || entry.date}</p>
        </div>
        <h1>{title}</h1>
        {entry.org && <p className="entry-details__org">{entry.org}</p>}
        {(entry.longDescription || entry.description) && <p className="entry-details__intro">{entry.longDescription || entry.description}</p>}
        {entry.verifyUrl && (
          <a className="btn btn-outline" href={entry.verifyUrl} target="_blank" rel="noopener noreferrer">
            Verify credential ↗
          </a>
        )}
      </header>

      {cover && (
        <figure className={`entry-details__cover ${entry.badge ? "entry-details__cover--badge" : ""}`}>
          <ImageButton images={photos} loading="eager" />
          <figcaption>Expand image ↗</figcaption>
        </figure>
      )}

      </div>

      {entry.story?.length > 0 && (
        <div className="detail-layout">
          <nav className="detail-index" aria-label="On this page">
            <p>The story</p>
            {entry.story.map((section, index) => (
              <a href={`#story-${index}`} key={index}><span>{String(index + 1).padStart(2, "0")}</span>{section.heading || `Part ${index + 1}`}</a>
            ))}
          </nav>
          <div className="entry-details__story">
            {entry.story.map((section, index) => (
              <DetailSection id={`story-${index}`} key={index} number={index + 1} title={section.heading || `Part ${index + 1}`}>
                {section.paragraphs.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
              </DetailSection>
            ))}
          </div>
        </div>
      )}

      {entry.images?.length > 0 && (
        <section className="entry-details__photos" aria-label="Photo gallery">
          <h2>In pictures</h2>
          <div className="entry-details__gallery">
            {entry.images.map((photo, index) => (
              <figure key={index}>
                <ImageButton images={photos} index={index + (cover ? 1 : 0)} />
                {photo.caption && <figcaption>{photo.caption}</figcaption>}
              </figure>
            ))}
          </div>
        </section>
      )}
      <EntryNavigation items={items} currentId={entry.id} category={category} label={label} />
      <footer className="entry-details__footer">{backLink}</footer>
    </article>
  );
}
