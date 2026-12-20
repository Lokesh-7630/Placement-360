import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
    ArrowRight,
    Briefcase,
    Check,
    Gauge,
    Hash,
    Layers,
    Plus,
    Sparkles
} from "lucide-react";

import AppShell from "../components/layout/AppShell";
import "./AIInterview.css";

const AVAILABLE_SKILLS = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Node.js",
    "MongoDB",
    "Python",
    "Java",
    "C++",
    "SQL"
];

function AIInterview() {
    const navigate = useNavigate();

    const [role, setRole] = useState("Frontend Developer");
    const [skills, setSkills] = useState([
        "HTML",
        "CSS",
        "JavaScript",
        "React"
    ]);
    const [difficulty, setDifficulty] = useState("medium");
    const [totalQuestions, setTotalQuestions] = useState(5);
    const [loading, setLoading] = useState(false);

    const handleSkillChange = (skill) => {
        setSkills((previous) =>
            previous.includes(skill)
                ? previous.filter((item) => item !== skill)
                : [...previous, skill]
        );
    };

    const handleStartInterview = async () => {
        if (!role.trim() || skills.length === 0) {
            toast.error("Please select a role and at least one skill.");
            return;
        }

        try {
            setLoading(true);

            const token = localStorage.getItem("token");

            if (!token) {
                toast.error("Please login first.");
                navigate("/login");
                return;
            }

            const response = await fetch(
                "http://localhost:5000/api/interviews/start",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        role,
                        skills,
                        difficulty,
                        totalQuestions
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to start interview.");
            }

            toast.success("Interview session ready!");

            navigate("/interview-session", {
                state: {
                    interviewId: data.interviewId,
                    role: data.role,
                    totalQuestions: data.totalQuestions,
                    firstQuestion: data.question
                }
            });
        } catch (error) {
            console.error("Interview start error:", error);
            toast.error(error.message || "Something went wrong.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <AppShell
            title="AI Mock Interview"
            subtitle="Configure your role, skills, and difficulty to start an adaptive AI interview session."
        >
            <div className="setup-layout">
                {/* Main Configuration Form */}
                <section className="ui-card setup-form-card">
                    <div className="setup-form-head">
                        <span className="ui-badge ui-badge-brand">
                            <Sparkles size={13} /> AI-POWERED PREPARATION
                        </span>
                        <h2>Configure Your Interview</h2>
                        <p>
                            Practice real-world technical questions tailored to
                            your target role and receive instant evaluation.
                        </p>
                    </div>

                    <div className="ui-field">
                        <label className="ui-label" htmlFor="setup-role">
                            Target Job Role
                        </label>
                        <select
                            id="setup-role"
                            className="ui-select"
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                        >
                            <option>Frontend Developer</option>
                            <option>Backend Developer</option>
                            <option>Full Stack Developer</option>
                            <option>Python Developer</option>
                            <option>Java Developer</option>
                            <option>Software Engineer</option>
                        </select>
                    </div>

                    <div className="ui-field">
                        <div className="setup-label-row">
                            <label className="ui-label">Select Your Skills</label>
                            <span className="ui-hint ui-num">
                                {skills.length} selected
                            </span>
                        </div>
                        <p className="ui-hint">
                            Choose the skills you want to be interviewed on.
                        </p>

                        <div className="setup-skills-grid">
                            {AVAILABLE_SKILLS.map((skill) => {
                                const isSelected = skills.includes(skill);
                                return (
                                    <button
                                        type="button"
                                        key={skill}
                                        className={`setup-skill-chip ${isSelected ? "selected" : ""}`}
                                        onClick={() => handleSkillChange(skill)}
                                        aria-pressed={isSelected}
                                    >
                                        {isSelected ? <Check size={14} /> : <Plus size={14} />}
                                        {skill}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    <div className="setup-two-col">
                        <div className="ui-field">
                            <label className="ui-label" htmlFor="setup-difficulty">
                                Difficulty Level
                            </label>
                            <select
                                id="setup-difficulty"
                                className="ui-select"
                                value={difficulty}
                                onChange={(e) => setDifficulty(e.target.value)}
                            >
                                <option value="easy">Easy</option>
                                <option value="medium">Medium</option>
                                <option value="hard">Hard</option>
                            </select>
                        </div>

                        <div className="ui-field">
                            <label className="ui-label" htmlFor="setup-questions">
                                Number of Questions
                            </label>
                            <select
                                id="setup-questions"
                                className="ui-select"
                                value={totalQuestions}
                                onChange={(e) =>
                                    setTotalQuestions(Number(e.target.value))
                                }
                            >
                                <option value={3}>3 Questions</option>
                                <option value={5}>5 Questions</option>
                                <option value={10}>10 Questions</option>
                                <option value={15}>15 Questions</option>
                                <option value={20}>20 Questions</option>
                            </select>
                        </div>
                    </div>

                    <button
                        type="button"
                        className="ui-btn ui-btn-primary ui-btn-lg ui-btn-block"
                        onClick={handleStartInterview}
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <span className="ui-spinner" /> Generating First Question...
                            </>
                        ) : (
                            <>
                                Start AI Interview <ArrowRight size={18} />
                            </>
                        )}
                    </button>
                </section>

                {/* Live Summary Sidebar Card */}
                <aside className="ui-card setup-summary-card">
                    <h3 className="ui-card-title">Session Summary</h3>
                    <p className="ui-card-subtitle">
                        Review your mock interview setup before starting.
                    </p>

                    <div className="setup-summary-list">
                        <div className="setup-summary-item">
                            <Briefcase size={16} />
                            <div>
                                <span>Role</span>
                                <strong>{role}</strong>
                            </div>
                        </div>

                        <div className="setup-summary-item">
                            <Layers size={16} />
                            <div>
                                <span>Skills Selected</span>
                                <strong className="ui-num">{skills.length}</strong>
                            </div>
                        </div>

                        <div className="setup-summary-item">
                            <Gauge size={16} />
                            <div>
                                <span>Difficulty</span>
                                <strong style={{ textTransform: "capitalize" }}>
                                    {difficulty}
                                </strong>
                            </div>
                        </div>

                        <div className="setup-summary-item">
                            <Hash size={16} />
                            <div>
                                <span>Total Questions</span>
                                <strong className="ui-num">{totalQuestions}</strong>
                            </div>
                        </div>
                    </div>

                    {skills.length > 0 && (
                        <div className="setup-summary-skills">
                            <span>Topics covered</span>
                            <div className="ui-chip-list">
                                {skills.map((skill) => (
                                    <span className="ui-chip ui-chip-brand" key={skill}>
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                </aside>
            </div>
        </AppShell>
    );
}

export default AIInterview;
