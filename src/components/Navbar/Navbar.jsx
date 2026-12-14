import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import useActiveSection from "../../hooks/useActiveSection";
import { profile } from "../../data/portfolio";
import "./Navbar.css";

const NAV_LINKS = [
  { label: "Projects", id: "projects" },
  { label: "About", id: "about" },
  { label: "Toolkit", id: "skills" },
  { label: "Recognition", id: "achievements" },
  { label: "Contact", id: "contact" },
];

// defined once, outside the component, so it's the same array every render
const NAV_IDS = ["home", ...NAV_LINKS.map((l) => l.id), "certifications"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";
  const activeSection = useActiveSection(isHome ? NAV_IDS : []);
  const active = activeSection === "certifications" ? "achievements" : activeSection;

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        document.getElementById("navigation-toggle")?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setOpen(false);
    if (isHome) {
      document.getElementById(id)?.scrollIntoView({ behavior: "auto" });
    } else {
      navigate("/#" + id);
    }
  };

  return (
    <header className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <div className="container navbar__inner">
        <Link
          to="/"
          className="navbar__logo"
          aria-label={`${profile.name} — home`}
          onClick={(e) => {
            if (isHome) {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "auto" });
            }
          }}
        >
          {profile.name.split(" ")[0]}
          <span className="navbar__logo-dot">.</span>
        </Link>

        <nav className="navbar__links" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`/#${link.id}`}
              aria-current={isHome && active === link.id ? "location" : undefined}
              className={`navbar__link ${isHome && active === link.id ? "is-active" : ""}`}
              onClick={(e) => handleNavClick(e, link.id)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <Link to="/projects" className="btn btn-outline navbar__cta">
          View all work
        </Link>

        <button
          id="navigation-toggle"
          className={`navbar__toggle ${open ? "is-open" : ""}`}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
        </button>
      </div>

      <nav id="mobile-navigation" aria-label="Mobile navigation" inert={!open} className={`navbar__mobile ${open ? "is-open" : ""}`}>
        {NAV_LINKS.map((link) => (
          <a key={link.id} href={`/#${link.id}`} onClick={(e) => handleNavClick(e, link.id)}>
            {link.label}
          </a>
        ))}
        <Link to="/projects" onClick={() => setOpen(false)}>
          All projects
        </Link>
      </nav>
    </header>
  );
}
