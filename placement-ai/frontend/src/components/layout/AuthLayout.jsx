import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { BrandLogo } from "../ui";
import "./AuthLayout.css";

export default function AuthLayout({ children, intro, heading, description, className = "", footerNote = "Learn · Prepare · Progress" }) {
  const headingIntro = (heading || description) ? (
    <div className="auth-layout__heading-intro">
      {heading ? <h1>{heading}</h1> : null}
      {description ? <p>{description}</p> : null}
    </div>
  ) : null;

  return (
    <div className={["auth-layout", className].filter(Boolean).join(" ")}>
      <header className="auth-layout__header">
        <BrandLogo className="auth-layout__brand" markClassName="auth-layout__brand-mark" nameClassName="auth-layout__brand-name" />
        <Link className="auth-layout__back" to="/">
          <ArrowLeft size={16} aria-hidden="true" /> Back to home
        </Link>
      </header>
      <main className="auth-layout__main">
        {intro ? <section className="auth-layout__intro">{intro}</section> : headingIntro ? <section className="auth-layout__intro">{headingIntro}</section> : null}
        <section className="auth-layout__content">{children}</section>
      </main>
      <footer className="auth-layout__footer">
        <span>© {new Date().getFullYear()} Placement 360</span>
        <span>{footerNote}</span>
      </footer>
    </div>
  );
}
