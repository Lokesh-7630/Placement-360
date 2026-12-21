import "./layout.css";

export default function Section({ children, title, description, actions, className = "" }) {
  return (
    <section className={`p360-section ${className}`.trim()}>
      {(title || description || actions) && <div className="p360-section__header"><div>{title && <h2>{title}</h2>}{description && <p>{description}</p>}</div>{actions}</div>}
      {children}
    </section>
  );
}
