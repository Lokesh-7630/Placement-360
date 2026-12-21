import "./ui.css";

export default function PageHeader({ eyebrow, title, description, actions, className = "" }) {
  return (
    <header className={`p360-page-header ${className}`.trim()}>
      <div>
        {eyebrow && <p className="p360-page-header__eyebrow">{eyebrow}</p>}
        <h1 className="p360-page-header__title">{title}</h1>
        {description && <p className="p360-page-header__description">{description}</p>}
      </div>
      {actions && <div className="p360-page-header__actions">{actions}</div>}
    </header>
  );
}
