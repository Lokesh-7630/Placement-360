import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
    AlertCircle,
    AlertTriangle,
    ArrowLeft,
    ArrowRight,
    CheckCircle2,
    Map,
    Sparkles
} from "lucide-react";

import AppShell from "../components/layout/AppShell";
import { analyzeInterview } from "../services/interviewService";
import "./SkillGapAnalysis.css";

function SkillGapAnalysis() {
    const { interviewId } = useParams();
    const navigate = useNavigate();

    const [analysis, setAnalysis] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchAnalysis = async () => {
            try {
                const data = await analyzeInterview(interviewId);
                setAnalysis(data.analysis);
            } catch (err) {
                setError(err.message || "Failed to load skill analysis.");
            } finally {
                setLoading(false);
            }
        };

        fetchAnalysis();
    }, [interviewId]);

    if (loading) {
        return (
            <AppShell title="Skill Gap Analysis">
                <div className="ui-state-box">
                    <div className="ui-state-icon">
                        <span className="ui-spinner" style={{ width: 24, height: 24 }} />
                    </div>
                    <h2>Analyzing Your Skills...</h2>
                    <p>AI is evaluating your interview performance and building personalized recommendations.</p>
                </div>
            </AppShell>
        );
    }

    if (error) {
        return (
            <AppShell title="Skill Gap Analysis">
                <div className="ui-state-box">
                    <div className="ui-state-icon danger">
                        <AlertCircle size={24} />
                    </div>
                    <h2>Analysis Failed</h2>
                    <p>{error}</p>
                    <button
                        type="button"
                        className="ui-btn ui-btn-primary"
                        onClick={() => navigate("/dashboard")}
                    >
                        Back to Dashboard
                    </button>
                </div>
            </AppShell>
        );
    }

    const getPriorityClass = (priority = "") => {
        const p = priority.toLowerCase();
        if (p === "high") return "ui-badge-danger";
        if (p === "medium") return "ui-badge-warning";
        return "ui-badge-info";
    };

    return (
        <AppShell
            title="Skill Gap Analysis"
            subtitle="Understand your core strengths and focus areas to accelerate placement readiness."
        >
            <div className="ui-stack">
                <div className="ui-page-actions" style={{ marginBottom: 0 }}>
                    <button
                        type="button"
                        className="ui-btn ui-btn-secondary ui-btn-sm"
                        onClick={() => navigate(`/interview-results/${interviewId}`)}
                    >
                        <ArrowLeft size={15} /> Back to Results
                    </button>

                    <button
                        type="button"
                        className="ui-btn ui-btn-primary"
                        onClick={() => navigate(`/learning-roadmap/${interviewId}`)}
                    >
                        <Map size={16} /> Generate My Learning Roadmap <ArrowRight size={15} />
                    </button>
                </div>

                {/* Overall Summary */}
                <section className="ui-card gap-summary-card">
                    <div className="gap-summary-head">
                        <span className="ui-badge ui-badge-brand">
                            <Sparkles size={13} /> Overall Performance
                        </span>
                    </div>
                    <p>{analysis.overallSummary}</p>
                </section>

                {/* Strengths vs Weaknesses */}
                <div className="gap-two-col">
                    <section className="ui-card gap-area-card">
                        <div className="gap-area-head strong">
                            <CheckCircle2 size={20} />
                            <h3>Strong Areas</h3>
                        </div>
                        <div className="gap-area-list">
                            {analysis.strongAreas.map((area, index) => (
                                <div className="gap-area-item strong" key={index}>
                                    <CheckCircle2 size={16} />
                                    <span>{area}</span>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="ui-card gap-area-card">
                        <div className="gap-area-head weak">
                            <AlertTriangle size={20} />
                            <h3>Areas to Improve</h3>
                        </div>
                        <div className="gap-area-list">
                            {analysis.weakAreas.map((area, index) => (
                                <div className="gap-area-item weak" key={index}>
                                    <AlertTriangle size={16} />
                                    <span>{area}</span>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                {/* Recommendations */}
                <section>
                    <div className="ui-section-heading">
                        <h3>Personalized Learning Recommendations</h3>
                        <p>Prioritized topics and concrete actions based on your interview answers.</p>
                    </div>

                    <div className="gap-rec-grid">
                        {analysis.recommendations.map((item, index) => (
                            <article className="ui-card ui-card-interactive gap-rec-card" key={index}>
                                <div className="gap-rec-top">
                                    <h4>{item.topic}</h4>
                                    <span className={`ui-badge ${getPriorityClass(item.priority)}`}>
                                        {item.priority}
                                    </span>
                                </div>

                                <div className="gap-rec-block">
                                    <span>Why improve</span>
                                    <p>{item.reason}</p>
                                </div>

                                <div className="gap-rec-block action">
                                    <span>Recommended action</span>
                                    <p>{item.action}</p>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>
            </div>
        </AppShell>
    );
}

export default SkillGapAnalysis;
