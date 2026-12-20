import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    ArrowRight,
    Brain,
    ChartNoAxesCombined,
    Bot,
    BookOpen,
    Target,
    ShieldCheck,
    Sparkles,
    Menu,
    X
} from "lucide-react";

import BrandLogo from "./components/layout/BrandLogo";
import ThemeToggle from "./components/layout/ThemeToggle";
import ScoreRing from "./components/ui/ScoreRing";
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

function Landing() {
    const navigate = useNavigate();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const goToLogin = () => {
        setMobileMenuOpen(false);
        navigate("/login");
    };

    return (
        <div className="landing-page">
            <header className="landing-nav-wrap">
                <nav className="landing-navbar" aria-label="Main navigation">
                    <BrandLogo as="a" href="#home" size={21} />

                    <div className="landing-nav-links">
                        <a href="#home">Home</a>
                        <a href="#features">Features</a>
                        <a href="#how-it-works">How It Works</a>
                        <a href="#about">About</a>
                    </div>

                    <div className="landing-nav-actions">
                        <ThemeToggle />
                        <button
                            type="button"
                            className="ui-btn ui-btn-ghost"
                            onClick={goToLogin}
                        >
                            Login
                        </button>
                        <button
                            type="button"
                            className="ui-btn ui-btn-primary"
                            onClick={goToLogin}
                        >
                            Get Started <ArrowRight size={16} />
                        </button>
                    </div>

                    <div className="landing-mobile-controls">
                        <ThemeToggle />
                        <button
                            type="button"
                            className="ui-icon-btn landing-mobile-btn"
                            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                            onClick={() => setMobileMenuOpen((prev) => !prev)}
                        >
                            {mobileMenuOpen ? <X size={19} /> : <Menu size={19} />}
                        </button>
                    </div>
                </nav>

                {mobileMenuOpen && (
                    <div className="landing-mobile-drawer">
                        <a href="#home" onClick={() => setMobileMenuOpen(false)}>
                            Home
                        </a>
                        <a href="#features" onClick={() => setMobileMenuOpen(false)}>
                            Features
                        </a>
                        <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)}>
                            How It Works
                        </a>
                        <a href="#about" onClick={() => setMobileMenuOpen(false)}>
                            About
                        </a>
                        <div className="landing-mobile-drawer-actions">
                            <button
                                type="button"
                                className="ui-btn ui-btn-secondary ui-btn-block"
                                onClick={goToLogin}
                            >
                                Login
                            </button>
                            <button
                                type="button"
                                className="ui-btn ui-btn-primary ui-btn-block"
                                onClick={goToLogin}
                            >
                                Get Started <ArrowRight size={16} />
                            </button>
                        </div>
                    </div>
                )}
            </header>

            <main>
                <section className="landing-hero" id="home">
                    <div className="landing-hero-content">
                        <div className="ui-badge ui-badge-brand landing-hero-badge">
                            <Sparkles size={14} />
                            AI-POWERED PLACEMENT PREPARATION
                        </div>

                        <h1>
                            Your Career.
                            <br />
                            Your Preparation.
                            <br />
                            <span>Your Future.</span>
                        </h1>

                        <p className="landing-hero-desc">
                            Get placement ready with intelligent mock interviews,
                            personalized performance insights and AI-powered learning
                            roadmaps — all in one focused workspace.
                        </p>

                        <div className="landing-hero-actions">
                            <button
                                type="button"
                                className="ui-btn ui-btn-primary ui-btn-lg"
                                onClick={goToLogin}
                            >
                                Start Your Journey <ArrowRight size={18} />
                            </button>
                            <a href="#features" className="ui-btn ui-btn-secondary ui-btn-lg">
                                Explore Features
                            </a>
                        </div>

                        <div className="landing-hero-note">
                            <ShieldCheck size={17} />
                            <span>Built to make your placement preparation smarter.</span>
                        </div>
                    </div>

                    <div className="landing-hero-visual">
                        <div className="landing-glow" aria-hidden="true" />

                        <div className="landing-preview-card">
                            <div className="landing-preview-top">
                                <div>
                                    <span className="landing-muted-label">YOUR PREPARATION</span>
                                    <h3>Performance Overview</h3>
                                </div>
                                <span className="ui-badge ui-badge-success">
                                    ● LIVE
                                </span>
                            </div>

                            <div className="landing-preview-score">
                                <div>
                                    <span className="landing-muted-label">Average Score</span>
                                    <h2 className="ui-num">
                                        78<small>/100</small>
                                    </h2>
                                    <span className="landing-positive">Steady upward trend</span>
                                </div>
                                <ScoreRing
                                    value={78}
                                    size={100}
                                    strokeWidth={9}
                                    label=""
                                />
                            </div>

                            <div className="landing-preview-stats">
                                <div>
                                    <Bot size={19} />
                                    <strong className="ui-num">12</strong>
                                    <span>Mock Interviews</span>
                                </div>
                                <div>
                                    <Target size={19} />
                                    <strong className="ui-num">08</strong>
                                    <span>Skills Tracked</span>
                                </div>
                            </div>

                            <div className="landing-preview-bottom">
                                <Sparkles size={16} />
                                <span>Your personalized learning journey starts here.</span>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="landing-section" id="features">
                    <div className="landing-section-heading">
                        <span className="landing-section-tag">WHAT WE OFFER</span>
                        <h2>
                            Everything You Need to <span>Get Hired</span>
                        </h2>
                        <p>
                            One platform to practice, analyze, improve and prepare for
                            your dream career.
                        </p>
                    </div>

                    <div className="landing-feature-grid">
                        {features.map((feature) => {
                            const Icon = feature.icon;
                            return (
                                <article
                                    className="ui-card ui-card-interactive landing-feature-card"
                                    key={feature.title}
                                >
                                    <div className="landing-feature-icon">
                                        <Icon size={23} />
                                    </div>
                                    <h3>{feature.title}</h3>
                                    <p>{feature.description}</p>
                                    <a href="#how-it-works">
                                        Learn more <ArrowRight size={14} />
                                    </a>
                                </article>
                            );
                        })}
                    </div>
                </section>

                <section className="landing-section landing-section-bordered" id="how-it-works">
                    <div className="landing-section-heading">
                        <span className="landing-section-tag">SIMPLE PROCESS</span>
                        <h2>
                            Your Journey to <span>Placement Success</span>
                        </h2>
                        <p>Four focused steps to make your preparation more effective.</p>
                    </div>

                    <div className="landing-steps-grid">
                        {steps.map((step) => (
                            <article className="ui-card landing-step-card" key={step.number}>
                                <span className="landing-step-number ui-num">{step.number}</span>
                                <h3>{step.title}</h3>
                                <p>{step.description}</p>
                            </article>
                        ))}
                    </div>
                </section>

                <section className="landing-cta-wrap" id="about">
                    <div className="landing-cta-section">
                        <div>
                            <span className="landing-cta-tag">YOUR NEXT CHAPTER STARTS HERE</span>
                            <h2>Ready to Take Your Placement Preparation to the Next Level?</h2>
                            <p>Build confidence. Improve your skills. Prepare for success.</p>
                        </div>
                        <button
                            type="button"
                            className="ui-btn ui-btn-white ui-btn-lg"
                            onClick={goToLogin}
                        >
                            Get Started <ArrowRight size={18} />
                        </button>
                    </div>
                </section>
            </main>

            <footer className="landing-footer">
                <BrandLogo as="a" href="#home" size={18} />
                <p>Empowering students for a better career.</p>
                <span>© 2026 Placement 360. All rights reserved.</span>
            </footer>
        </div>
    );
}

export default Landing;
