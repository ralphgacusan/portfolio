import ImageButton from "../../components/ImageViewer/ImageViewer";
import EntryNavigation from "../../components/EntryNavigation/EntryNavigation";
import DetailSection from "../../components/DetailSection/DetailSection";
import { Link, useParams } from "react-router-dom";
import { projects } from "../../data/projects";
import TechnologyBadge from "../../components/TechnologyBadge/TechnologyBadge";
import "./ProjectDetails.css";

const sections = ["My role", "Technical implementation", "Key features", "Challenges & solutions"];

export default function ProjectDetails() {
  const { projectId } = useParams();
  const project = projects.find((p) => p.id === projectId);

  if (!project) {
    return (
      <div className="project-not-found container">
        <p className="section-label">404</p>
        <h1>Project not found</h1>
        <p>There's no project matching "{projectId}". It may have been renamed or removed.</p>
        <Link to="/projects" className="btn">Back to all projects</Link>
      </div>
    );
  }

  const photos = (project.images || []).map((src, i) => ({ src, alt: `${project.title} screenshot ${i + 1}` }));

  return (
    <article className="project-details detail-page" key={project.id}>
      <div className="container">
        <Link to="/projects" className="project-details__back">← All projects</Link>
        <header className="project-details__header">
          <div>
            <p className="section-label">~/projects <span>/ {project.year}</span></p>
            <h1>{project.title}</h1>
            <p className="project-details__overview">{project.longDescription}</p>
            <div className="project-details__links">
              {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn">{project.demo.endsWith("/docs") ? "Explore API docs ↗" : "Live demo ↗"}</a>}
              {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-outline">View code ↗</a>}
            </div>
          </div>
          <aside className="project-details__snapshot" aria-label="Project at a glance">
            <p className="project-details__eyebrow">At a glance</p>
            <dl>
              <div><dt>Year</dt><dd>{project.year}</dd></div>
              <div><dt>My contribution</dt><dd>{project.role}</dd></div>
            </dl>
            <p className="project-details__eyebrow">Built with</p>
            <div className="project-details__stack">
              {project.technologies.map((tech) => <TechnologyBadge key={tech} name={tech} icon={tech.toLowerCase().replace(/[.\s]/g, "")} />)}
            </div>
          </aside>
        </header>

        {photos.length > 0 && (
          <section className="project-details__visuals" aria-label="Project screenshots">
            <div className="project-details__cover"><ImageButton images={photos} loading="eager" /></div>
          </section>
        )}

        {photos.length > 1 && <section className="project-details__screenshots" aria-label="More project screenshots">
            <div className="project-details__gallery-heading"><p className="section-label">A closer look</p><span>{photos.length} images · Expand ↗</span></div>
            <div className="project-details__gallery">
              {photos.slice(1).map((photo, i) => <div className="project-details__gallery-item" key={photo.src}>
                <ImageButton images={photos} index={i + 1} />
                <span className="project-details__image-number">{String(i + 2).padStart(2, "0")}</span>
              </div>)}
            </div>
        </section>}
        <div className="detail-layout">
          <nav className="detail-index" aria-label="On this project page">
            <p>Inside the project</p>
            {sections.map((title, i) => <a href={`#project-section-${i}`} key={title}><span>{String(i + 1).padStart(2, "0")}</span>{title}</a>)}
          </nav>
          <div className="project-details__body">
            <DetailSection id="project-section-0" number={1} title={sections[0]}><p>{project.role}</p></DetailSection>
            <DetailSection id="project-section-1" number={2} title={sections[1]}><p>{project.implementation}</p></DetailSection>
            <DetailSection id="project-section-2" number={3} title={sections[2]}>
              <ul className="project-details__features">{project.features.map((feature, i) => <li key={feature}><span>{String(i + 1).padStart(2, "0")}</span>{feature}</li>)}</ul>
            </DetailSection>
            <DetailSection id="project-section-3" number={4} title={sections[3]}>
              <ul className="project-details__pairs">{project.challenges.map((challenge, i) => <li key={challenge}>
                <span className="project-details__eyebrow">The challenge</span><p className="project-details__challenge">{challenge}</p>
                {project.solutions[i] && <><span className="project-details__eyebrow">The approach</span><p>{project.solutions[i]}</p></>}
              </li>)}</ul>
            </DetailSection>
          </div>
        </div>
        <EntryNavigation items={projects} currentId={project.id} category="projects" label="Projects" />
      </div>
    </article>
  );
}
