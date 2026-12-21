import "./ui.css";

export default function StatCard({ label, value, helper, icon: Icon, className = "" }) {
  return (
    <article className={`p360-stat-card ${className}`.trim()}>
      <div className="p360-stat-card__top">
        <span className="p360-stat-card__label">{label}</span>
        {Icon && <span className="p360-stat-card__icon"><Icon size={18} aria-hidden="true" /></span>}
      </div>
      <strong className="p360-stat-card__value">{value}</strong>
      {helper && <span className="p360-stat-card__helper">{helper}</span>}
    </article>
  );
}
