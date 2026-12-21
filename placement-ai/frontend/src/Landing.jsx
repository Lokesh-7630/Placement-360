import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { BrandLogo, Button } from "./components/ui";
import {
  ArrowRight,
  BookOpenCheck,
  BrainCircuit,
  BriefcaseBusiness,
  Check,
  ChevronRight,
  GraduationCap,
  Menu,
  Mic2,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  X,
} from "lucide-react";

import "./App.css";

const features = [
  {
    icon: Mic2,
    eyebrow: "PRACTICE",
    title: "AI mock interviews",
    description:
      "Build confidence with role-focused technical and HR interviews, then learn from structured feedback.",
  },
  {
    icon: TrendingUp,
    eyebrow: "MEASURE",
    title: "Performance insights",
    description:
      "See how your interview scores change over time and understand where your preparation is improving.",
  },
  {
    icon: Target,
    eyebrow: "IMPROVE",
    title: "Skill gap analysis",
    description:
      "Identify strengths and missing skills so you can spend more time on what matters most.",
  },
  {
    icon: BookOpenCheck,
    eyebrow: "PLAN",
    title: "Personalized roadmaps",
    description:
      "Turn your improvement areas into a clear learning path with practical next steps.",
  },
];

const steps = [
  {
    number: "01",
    title: "Set up your profile",
    description: "Add your academic details, skills and the roles you want to pursue.",
  },
  {
    number: "02",
    title: "Practice with purpose",
    description: "Take AI-assisted mock interviews built around your preparation goals.",
  },
  {
    number: "03",
    title: "Understand your progress",
    description: "Review clear feedback, performance trends and skill gaps.",
  },
  {
    number: "04",
    title: "Keep moving forward",
    description: "Follow your roadmap and make each practice session count.",
  },
];

const navItems = [
  ["Home", "#home"],
  ["Features", "#features"],
  ["How it works", "#how-it-works"],
  ["About", "#about"],
];

function Brand({ onClick }) {
  return (
    <BrandLogo
      href="#home"
      onClick={onClick}
      className="landing-brand"
      markClassName="landing-brand-mark"
      nameClassName="landing-brand-name"
      iconSize={23}
    />
  );
}

function Navbar({ onLogin }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="landing-header">
      <nav className="landing-navbar" aria-label="Main navigation">
        <Brand onClick={closeMenu} />

        <div className="landing-nav-links">
          {navItems.map(([label, href]) => (
            <a href={href} key={href}>
              {label}
            </a>
          ))}
        </div>

        <div className="landing-nav-actions">
          <Button variant="ghost" size="sm" className="landing-login-link" onClick={onLogin}>
            Log in
          </Button>
          <Button variant="primary" className="landing-button landing-button-primary landing-nav-cta" endIcon={<ArrowRight size={16} />} onClick={onLogin}>
            Get started
          </Button>
        </div>

        <button
          className="landing-menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="landing-mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {menuOpen && (
        <div className="landing-mobile-menu" id="landing-mobile-menu">
          {navItems.map(([label, href]) => (
            <a href={href} key={href} onClick={closeMenu}>
              {label} <ChevronRight size={16} />
            </a>
          ))}
          <Button variant="primary" className="landing-button landing-button-primary" endIcon={<ArrowRight size={16} />} onClick={onLogin}>
            Get started
          </Button>
        </div>
      )}
    </header>
  );
}

function DashboardPreview() {
  return (
    <div className="landing-preview-wrap" aria-label="Illustrative student performance dashboard preview">
      <div className="landing-preview-orbit landing-preview-orbit-one" />
      <div className="landing-preview-orbit landing-preview-orbit-two" />

      <div className="landing-preview-card">
        <div className="landing-preview-heading">
          <div>
            <span className="landing-preview-kicker">STUDENT OVERVIEW</span>
            <h2>Your progress, at a glance.</h2>
          </div>
          <span className="landing-preview-avatar">S</span>
        </div>

        <div className="landing-preview-score-panel">
          <div>
            <span className="landing-preview-label">Preparation score</span>
            <div className="landing-preview-score">78<span>/100</span></div>
            <span className="landing-preview-positive"><TrendingUp size={14} /> Your progress is moving forward</span>
          </div>
          <div className="landing-score-ring" aria-label="78 percent">
            <div className="landing-score-ring-inner"><strong>78%</strong><span>Overall</span></div>
          </div>
        </div>

        <div className="landing-preview-metrics">
          <div className="landing-preview-metric">
            <span className="landing-metric-icon landing-metric-purple"><Mic2 size={17} /></span>
            <strong>12</strong>
            <span>Mock interviews</span>
          </div>
          <div className="landing-preview-metric">
            <span className="landing-metric-icon landing-metric-blue"><Target size={17} /></span>
            <strong>08</strong>
            <span>Skills tracked</span>
          </div>
          <div className="landing-preview-metric">
            <span className="landing-metric-icon landing-metric-green"><Check size={17} /></span>
            <strong>06</strong>
            <span>Goals completed</span>
          </div>
        </div>

        <div className="landing-preview-focus">
          <div className="landing-preview-focus-copy">
            <span className="landing-preview-label">CURRENT FOCUS</span>
            <strong>Technical interview preparation</strong>
          </div>
          <span className="landing-preview-focus-icon"><BrainCircuit size={19} /></span>
          <div className="landing-preview-progress"><span /></div>
          <div className="landing-preview-progress-meta"><span>Weekly learning goal</span><strong>4 of 5 hours</strong></div>
        </div>
      </div>

      <div className="landing-floating-note landing-floating-note-top">
        <span className="landing-floating-note-icon"><Sparkles size={16} /></span>
        <span><strong>Practice smarter</strong><small>One step at a time</small></span>
      </div>
      <div className="landing-floating-note landing-floating-note-bottom">
        <span className="landing-floating-check"><Check size={15} /></span>
        <span><strong>Progress that you can see</strong><small>Your preparation journey</small></span>
      </div>
    </div>
  );
}

function SectionHeading({ eyebrow, title, highlight, description }) {
  return (
    <div className="landing-section-heading">
      <span className="landing-eyebrow">{eyebrow}</span>
      <h2>{title} <span>{highlight}</span></h2>
      <p>{description}</p>
    </div>
  );
}

function FeatureCard({ feature, index }) {
  const Icon = feature.icon;
  return (
    <article className="landing-feature-card">
      <div className="landing-feature-card-top">
        <span className={`landing-feature-icon landing-feature-icon-${index + 1}`}><Icon size={21} /></span>
        <span className="landing-feature-index">0{index + 1}</span>
      </div>
      <span className="landing-feature-eyebrow">{feature.eyebrow}</span>
      <h3>{feature.title}</h3>
      <p>{feature.description}</p>
      <a href="#how-it-works" className="landing-text-link">Explore the process <ArrowRight size={15} /></a>
    </article>
  );
}

function Landing() {
  const navigate = useNavigate();
  const goToLogin = () => navigate("/login");

  return (
    <div className="landing-page">
      <Navbar onLogin={goToLogin} />

      <main>
        <section className="landing-hero" id="home">
          <div className="landing-hero-copy">
            <div className="landing-hero-badge"><span><Sparkles size={14} /></span> YOUR CAREER JOURNEY, POWERED BY AI</div>
            <h1>Prepare with purpose.<br /><span>Present your best.</span></h1>
            <p className="landing-hero-description">
              Make placement preparation more focused with AI mock interviews,
              actionable performance insights and personalized learning roadmaps.
            </p>
            <div className="landing-hero-actions">
              <Button variant="primary" className="landing-button landing-button-primary landing-hero-cta" endIcon={<ArrowRight size={17} />} onClick={goToLogin}>
                Start your journey
              </Button>
              <a href="#features" className="landing-button landing-button-secondary">
                Explore features <ChevronRight size={17} />
              </a>
            </div>
            <div className="landing-hero-assurance"><ShieldCheck size={17} /> A clearer path from preparation to placement.</div>
          </div>

          <DashboardPreview />
          <div className="landing-hero-decoration landing-hero-decoration-one" />
          <div className="landing-hero-decoration landing-hero-decoration-two" />
        </section>

        <section className="landing-trust-strip" aria-label="Platform highlights">
          <div><BrainCircuit size={18} /><span>AI-assisted preparation</span></div>
          <i />
          <div><Target size={18} /><span>Goal-oriented learning</span></div>
          <i />
          <div><BriefcaseBusiness size={18} /><span>Career-focused practice</span></div>
          <i />
          <div><Users size={18} /><span>Built for students</span></div>
        </section>

        <section className="landing-section landing-features" id="features">
          <SectionHeading
            eyebrow="A COMPLETE PREPARATION SPACE"
            title="Everything you need to"
            highlight="move forward."
            description="Bring your practice, progress and learning plan together in one place."
          />
          <div className="landing-feature-grid">
            {features.map((feature, index) => <FeatureCard feature={feature} index={index} key={feature.title} />)}
          </div>
        </section>

        <section className="landing-process-section" id="how-it-works">
          <div className="landing-process-inner">
            <div className="landing-process-intro">
              <span className="landing-eyebrow">A SIMPLE, GUIDED FLOW</span>
              <h2>Small steps.<br /><span>Stronger outcomes.</span></h2>
              <p>Preparation works best when you know what to do next. Placement 360 helps you turn practice into a consistent routine.</p>
              <Button variant="outline" className="landing-button landing-button-outline" endIcon={<ArrowRight size={16} />} onClick={goToLogin}>Begin preparing</Button>
            </div>
            <div className="landing-steps-list">
              {steps.map((step) => (
                <article className="landing-step" key={step.number}>
                  <span className="landing-step-number">{step.number}</span>
                  <div><h3>{step.title}</h3><p>{step.description}</p></div>
                  <ChevronRight className="landing-step-chevron" size={19} />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="landing-cta-section" id="about">
          <div className="landing-cta-glow" />
          <div className="landing-cta-content">
            <span className="landing-cta-kicker"><GraduationCap size={16} /> YOUR NEXT CHAPTER STARTS HERE</span>
            <h2>Make your next opportunity <span>your best one.</span></h2>
            <p>Build confidence, strengthen your skills and walk into every opportunity better prepared.</p>
          </div>
          <Button variant="light" className="landing-button landing-button-white" endIcon={<ArrowRight size={17} />} onClick={goToLogin}>Get started</Button>
        </section>
      </main>

      <footer className="landing-footer">
        <Brand />
        <p>Helping students prepare for what comes next.</p>
        <span>© {new Date().getFullYear()} Placement 360. All rights reserved.</span>
      </footer>
    </div>
  );
}

export default Landing;
