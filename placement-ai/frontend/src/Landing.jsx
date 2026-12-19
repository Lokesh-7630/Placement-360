import { useNavigate } from "react-router-dom"; 
import {
  ArrowRight,
  Brain,
  ChartNoAxesCombined,
  GraduationCap,
  Bot,
  BookOpen,
  Target,
  ShieldCheck,
  Users,
  Sparkles,
  Menu
} from "lucide-react";

import "./App.css";

const features = [
  {
    icon: Bot,
    title: "AI Mock Interviews",
    description:
      "Practice real-world technical and HR interviews with AI-generated questions and instant feedback."
  },
  {
    icon: ChartNoAxesCombined,
    title: "Performance Analytics",
    description:
      "Track your interview scores, understand your progress and measure your preparation."
  },
  {
    icon: Brain,
    title: "Skill Gap Analysis",
    description:
      "Identify your strengths and weaknesses with intelligent skill matching and analysis."
  },
  {
    icon: BookOpen,
    title: "Personalized Roadmaps",
    description:
      "Follow structured learning plans designed around your individual improvement areas."
  }
];

const steps = [
  {
    number: "01",
    title: "Create Your Profile",
    description: "Add your skills, academic details and career interests."
  },
  {
    number: "02",
    title: "Practice with AI",
    description: "Attempt adaptive mock interviews tailored to your target role."
  },
  {
    number: "03",
    title: "Analyze Performance",
    description: "Discover your strengths and the concepts you need to improve."
  },
  {
    number: "04",
    title: "Follow Your Roadmap",
    description: "Improve consistently with personalized learning recommendations."
  }
];

function App() {
  const navigate = useNavigate();
  return (
    
    <div className="app">
      <nav className="navbar">
        <a href="#home" className="brand">
          <span className="brand-icon">
            <GraduationCap size={25} />
          </span>
          <span>Placement <strong>360</strong></span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#about">About</a>
        </div>

        <div className="nav-actions">
          <button className="login-btn" onClick={() => navigate("/login")}>Login</button>
          <button className="primary-btn "onClick={() => navigate("/login")}>
            Get Started <ArrowRight size={16} />
          </button>
        </div>

        <button className="mobile-menu" aria-label="Open menu">
          <Menu />
        </button>
      </nav>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="hero-badge">
              <Sparkles size={15} />
              AI-POWERED PLACEMENT PREPARATION
            </div>

            <h1>
              Your Career.
              <br />
              Your Preparation.
              <br />
              <span>Your Future.</span>
            </h1>

            <p className="hero-description">
              Get placement ready with intelligent mock interviews,
              personalized performance insights and AI-powered learning
              roadmaps.
            </p>

            <div className="hero-actions">
              <button className="primary-btn hero-btn" onClick={() => navigate("/login")}>
                Start Your Journey <ArrowRight size={18} />
              </button>
              <a href="#features" className="secondary-btn">
                Explore Features
              </a>
            </div>

            <div className="hero-note">
              <ShieldCheck size={17} />
              Built to make your placement preparation smarter.
            </div>
          </div>

          <div className="hero-visual">
            <div className="glow"></div>

            <div className="preview-card">
              <div className="preview-top">
                <div>
                  <span className="muted-label">YOUR PREPARATION</span>
                  <h3>Performance Overview</h3>
                </div>
                <span className="live-dot">● LIVE</span>
              </div>

              <div className="score-card">
                <div>
                  <span className="muted-label">Average Score</span>
                  <h2>78<span>/100</span></h2>
                  <span className="positive">Keep improving!</span>
                </div>
                <div className="score-circle">
                  <span>78%</span>
                </div>
              </div>

              <div className="preview-stats">
                <div>
                  <Bot size={20} />
                  <strong>12</strong>
                  <span>Interviews</span>
                </div>
                <div>
                  <Target size={20} />
                  <strong>08</strong>
                  <span>Skills tracked</span>
                </div>
              </div>

              <div className="preview-bottom">
                <Sparkles size={17} />
                Your personalized learning journey starts here.
              </div>
            </div>
          </div>
        </section>

        <section className="features-section" id="features">
          <div className="section-heading">
            <span className="section-tag">WHAT WE OFFER</span>
            <h2>Everything You Need to <span>Get Hired</span></h2>
            <p>
              One platform to practice, analyze, improve and prepare for
              your dream career.
            </p>
          </div>

          <div className="feature-grid">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <article className="feature-card" key={feature.title}>
                  <div className="feature-icon">
                    <Icon size={25} />
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                  <a href="#how-it-works">
                    Learn more <ArrowRight size={15} />
                  </a>
                </article>
              );
            })}
          </div>
        </section>

        <section className="steps-section" id="how-it-works">
          <div className="section-heading">
            <span className="section-tag">SIMPLE PROCESS</span>
            <h2>Your Journey to <span>Placement Success</span></h2>
            <p>Four steps to make your preparation more effective.</p>
          </div>

          <div className="steps-grid">
            {steps.map((step) => (
              <article className="step-card" key={step.number}>
                <span className="step-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="cta-section" id="about">
          <div>
            <span className="section-tag">YOUR NEXT CHAPTER STARTS HERE</span>
            <h2>Ready to Take Your Placement Preparation to the Next Level?</h2>
            <p>Build confidence. Improve your skills. Prepare for success.</p>
          </div>
          <button className="primary-btn" onClick={() => navigate("/login")}>
            Get Started <ArrowRight size={18} />
          </button>
        </section>
      </main>

      <footer className="footer">
        <a href="#home" className="brand">
          <span className="brand-icon">
            <GraduationCap size={22} />
          </span>
          <span>Placement <strong>360</strong></span>
        </a>
        <p>Empowering students for a better career.</p>
        <span>© 2026 Placement 360. All rights reserved.</span>
      </footer>
    </div>
  );
}

export default App;
