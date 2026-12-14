import { profile, socialLinks } from "../../data/portfolio";
import { Link } from "react-router-dom";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import "./Hero.css";

const socialIcons = { github: FiGithub, linkedin: FiLinkedin, mail: FiMail };

export default function Hero() {
  return (
    <section id="home" className="hero section">
      <div className="container hero__inner">
        <div className="hero__content">
          <p className="hero__eyebrow"><span className="status-dot" /> {profile.role} · {profile.location}</p>
          <h1 className="hero__headline">{profile.headline}</h1>
          <p className="hero__subhead">{profile.subhead}</p>

          <div className="hero__terminal" aria-hidden="true">
            <div className="hero__terminal-bar">
              <span /> <span /> <span />
            </div>
            <div className="hero__terminal-body">
              <p>{profile.terminalLine}</p>
              <p className="hero__terminal-output">{profile.terminalOutput}<span className="hero__cursor">▍</span></p>
            </div>
          </div>

          <div className="hero__actions">
            <a href="#projects" className="btn">View work <span aria-hidden="true">↗</span></a>
            <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">View resume <span aria-hidden="true">↗</span></a>
          </div>
          <div className="hero__socials" aria-label="Social links">
            {socialLinks.map((link) => {
              const Icon = socialIcons[link.icon];
              return <a key={link.label} href={link.href} aria-label={link.label} title={link.label} {...(link.href.startsWith("https:") ? { target: "_blank", rel: "noopener noreferrer" } : {})}><Icon aria-hidden="true" /></a>;
            })}
          </div>
          <p className="hero__availability">Open to internships, roles & freelance.</p>
        </div>
        <aside className="hero__notes" aria-label="Explore my engineering work">
          <div className="hero__notes-heading"><span>FROM THE WORKBENCH</span><span aria-hidden="true">↙</span></div>
          <p className="hero__notes-intro">Built beneath<br />the interface.</p>
          {[
            ["01", "Real-time systems", "FastAPI · PostgreSQL · WebSockets", "nurtura"],
            ["02", "End-to-end commerce", "Laravel · MySQL · Payments", "timplato"],
            ["03", "Hardware meets software", "Raspberry Pi · OCR · Python", "lecture-to-document"],
            ["04", "Data science & AI", "Python · Machine learning", "household-segmentation"],
          ].map(([number, title, stack, id]) => <Link className="hero__note" to={`/projects/${id}`} key={id}><span>{number}</span><div><strong>{title}</strong><small>{stack}</small></div><span aria-hidden="true">↗</span></Link>)}
          <div className="hero__notes-footer"><span className="status-dot" /> Backend first. Built end to end.</div>
        </aside>
      </div>

      <a href="#projects" className="hero__scroll-cue" aria-label="Scroll to selected projects">
        <span className="hero__scroll-line" />
        Scroll
      </a>
    </section>
  );
}
