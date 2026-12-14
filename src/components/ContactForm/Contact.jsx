import useReveal from "../../hooks/useReveal";
import { profile, socialLinks } from "../../data/portfolio";
import ContactForm from "./ContactForm";
import "./Contact.css";

export default function Contact() {
  const revealRef = useReveal();

  return (
    <section id="contact" className="section contact">
      <div className="container contact__inner">
        <div className="contact__intro">
          <p className="section-label">05 / get in touch</p>
          <h2 className="section-heading">Let's work together.</h2>
          <p className="contact__copy">{profile.availability}.</p>
          <a className="contact__email" href={`mailto:${profile.email}`}>{profile.email} <span aria-hidden="true">↗</span></a>
          {profile.phone && <a className="contact__phone" href={`tel:+63${profile.phone.replace(/\s/g, "").slice(1)}`}>{profile.phone}</a>}
          <ul className="contact__social">
            {socialLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="reveal" ref={revealRef}>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
