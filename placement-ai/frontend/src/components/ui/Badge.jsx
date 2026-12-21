import "./ui.css";

export default function Badge({ children, tone = "primary", className = "" }) {
  return <span className={`p360-badge p360-badge--${tone} ${className}`.trim()}>{children}</span>;
}
