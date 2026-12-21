import "./InfoItem.css";

export default function InfoItem({ icon: Icon, title, description, className = "" }) {
  return (
    <div className={["ui-info-item", className].filter(Boolean).join(" ")}>
      {Icon ? <span className="ui-info-item__icon"><Icon size={18} aria-hidden="true" /></span> : null}
      <span className="ui-info-item__copy">
        <strong>{title}</strong>
        {description ? <span>{description}</span> : null}
      </span>
    </div>
  );
}
