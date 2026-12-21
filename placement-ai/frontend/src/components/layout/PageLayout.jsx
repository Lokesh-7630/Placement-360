import "./layout.css";

export default function PageLayout({ children, className = "", width = "default" }) {
  return <main className={`p360-layout p360-layout--${width} ${className}`.trim()}>{children}</main>;
}
