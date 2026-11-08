import { Link } from "react-router-dom";
import "./EntryNavigation.css";

export default function EntryNavigation({ items, currentId, category, label }) {
  const index = items.findIndex((item) => item.id === currentId);
  if (index < 0 || items.length < 2) return null;
  const previous = items[index - 1];
  const next = items[index + 1];
  return (
    <nav className="entry-navigation" aria-label={`${label} navigation`}>
      {previous && <Link className="entry-navigation__previous" rel="prev" to={`/${category}/${previous.id}`}>
        <span className="entry-navigation__direction"><span className="entry-navigation__arrow" aria-hidden="true">←</span> Previous</span>
        <strong>{previous.title || previous.role || previous.name}</strong>
      </Link>}
      {next && <Link className="entry-navigation__next" rel="next" to={`/${category}/${next.id}`}>
        <span className="entry-navigation__direction">Next <span className="entry-navigation__arrow" aria-hidden="true">→</span></span>
        <strong>{next.title || next.role || next.name}</strong>
      </Link>}
    </nav>
  );
}
