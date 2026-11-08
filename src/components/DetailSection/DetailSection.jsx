import useReveal from "../../hooks/useReveal";
import "./DetailSection.css";

export default function DetailSection({ id, number, title, children }) {
  const ref = useReveal();
  return (
    <section id={id} className="detail-section reveal" ref={ref}>
      <div className="detail-section__heading">
        <span className="detail-section__number">{String(number).padStart(2, "0")}</span>
        <h2>{title}</h2>
      </div>
      {children}
    </section>
  );
}
