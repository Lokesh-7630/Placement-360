import "./Card.css";

export default function Card({ as: Element = "div", className = "", children, ...props }) {
  return <Element {...props} className={["ui-card", className].filter(Boolean).join(" ")}>{children}</Element>;
}
