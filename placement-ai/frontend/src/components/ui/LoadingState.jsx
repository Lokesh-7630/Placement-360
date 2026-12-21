import "./ui.css";

export default function LoadingState({ label = "Loading…", className = "" }) {
  return <div className={`p360-loading ${className}`.trim()} role="status"><span className="p360-loading__spinner" />{label}</div>;
}
