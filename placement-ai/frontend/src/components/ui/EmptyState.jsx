import "./ui.css";

export default function EmptyState({ title, description, action, className = "" }) {
  return (
    <div className={`p360-empty ${className}`.trim()}>
      <h3>{title}</h3>
      {description && <p>{description}</p>}
      {action && <div className="p360-empty__action">{action}</div>}
    </div>
  );
}
