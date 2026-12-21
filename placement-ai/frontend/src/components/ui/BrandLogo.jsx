import { GraduationCap } from "lucide-react";
import { Link } from "react-router-dom";
import "./BrandLogo.css";

export default function BrandLogo({
  to = "/",
  href,
  onClick,
  className = "",
  markClassName = "",
  nameClassName = "",
  iconSize = 23,
  label = "Placement 360 home",
}) {
  const classes = ["ui-brand", className].filter(Boolean).join(" ");
  const content = (
    <>
      <span className={["ui-brand__mark", markClassName].filter(Boolean).join(" ")}>
        <GraduationCap size={iconSize} strokeWidth={2.2} aria-hidden="true" />
      </span>
      <span className={["ui-brand__name", nameClassName].filter(Boolean).join(" ")}>
        Placement <strong>360</strong>
      </span>
    </>
  );

  return href
    ? <a className={classes} href={href} onClick={onClick} aria-label={label}>{content}</a>
    : <Link className={classes} to={to} onClick={onClick} aria-label={label}>{content}</Link>;
}
