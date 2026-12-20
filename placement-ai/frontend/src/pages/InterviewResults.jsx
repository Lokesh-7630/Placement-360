import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    AlertCircle,
    ArrowLeft,
    CheckCircle2,
    Clock,
    Map,
    MessageSquare,
    Sparkles,
    Target
} from "lucide-react";

import AppShell from "../components/layout/AppShell";
import ScoreRing from "../components/ui/ScoreRing";
import { getInterviewResult } from "../services/interviewService";
import "./InterviewResults.css";

function InterviewResults() {
    const { interviewId } = useParams();
    const navigate = useNavigate();

    const [interview, setInterview] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchResults = async () => {
            try {
                const data = await getInterviewResult(interviewId);
                setInterview(data.interview || data.data || data);
            } catch (err) {
                setError(err.message || "Failed to load interview results.");
            } finally {
                setLoading(false);
            }
        };

        fetchResults();
    }, [interviewId]);

    if (loading) {
        return (
            <AppShell title="Interview Results">
                <div className="ui-stack">
                    <div className="ui-stats-grid">
                        {[1, 2, 3].map((n) => (
                            <div className="ui-stat-card" key={n}>
                                <div className="ui-skeleton" style={{ height: 14, width: "50%" }} />
                                <div className="ui-skeleton" style={{ height: 30, width: "45%" }} />
                            </div>
                        ))}
                    </div>
                    <div className="ui-card">
                        <div className="ui-skeleton" style={{ height: 220, width: "100%" }} />
                    </div>
                </div>
            </AppShell>
        );
    }

    if (error) {
        return (
            <AppShell title="Interview Results">
                <div className="ui-state-box">
                    <div className="ui-state-icon danger">
                        <AlertCircle size={24} />
                    </div>
                    <h2>Unable to load results</h2>
                    <p>{error}</p>
                    <div className="ui-state-actions">
                        <button
                            type="button"
                            className="ui-btn ui-btn-primary"
                            onClick={() => navigate("/dashboard")}
                        >
                            Back to Dashboard
                        </button>
                    </div>
                </div>
            </AppShell>
        );
    }

    if (!interview) {
        return (
            <AppShell title="Interview Results">
                <div className="ui-state-box">
                    <div className="ui-state-icon">
                        <AlertCircle size={24} />
                    </div>
                    <h2>No interview results found</h2>
                    <p>This interview session could not be located.</p>
                    <button
                        type="button"
                        className="ui-btn ui-btn-primary"
                        onClick={() => navigate("/interview-history")}
                    >
                        View Interview History
                    </button>
                </div>
            </AppShell>
        );
    }

    const history = interview.history || [];
    const score = Math.round(interview.averageScore || 0);

    return (
        <AppShell
            title="Interview Results"
            subtitle={`${interview.role || "Mock"} Interview — detailed AI evaluation and question-wise feedback.`}
        >
            <div className="ui-stack">
                {/* Top Action Bar */}
                <div className="ui-page-actions results-topbar-actions">
                    <button
                        type="button"
                        className="ui-btn ui-btn-secondary ui-btn-sm"
                        onClick={() => navigate("/interview-history")}
                    >
                        <ArrowLeft size={15} /> All Interviews
                    </button>

                    <div className="results-cta-group">
                        <button
                            type="button"
                            className="ui-btn ui-btn-secondary"
                            onClick={() =>
                                navigate(`/learning-roadmap/${interviewId}`)
                            }
                        >
                            <Map size={16} /> Learning Roadmap
                        </button>
                        <button
                            type="button"
                            className="ui-btn ui-btn-primary"
                            onClick={() =>
                                navigate(`/skill-gap-analysis/${interviewId}`)
                            }
                        >
                            <Target size={16} /> Analyze My Skills
                        </button>
                    </div>
                </div>

                {/* Summary Row */}
                <section className="results-summary-grid">
                    <div className="ui-card results-overview-card">
                        <ScoreRing
                            value={score}
                            size={128}
                            strokeWidth={10}
                            label="Overall score"
                        />
                        <div className="results-overview-meta">
                            <span className="ui-badge ui-badge-brand">
                                {interview.role || "Mock Interview"}
                            </span>
                            <h3>Performance Summary</h3>
                            {interview.skills?.length > 0 && (
                                <div className="ui-chip-list">
                                    {interview.skills.map((skill) => (
                                        <span className="ui-chip" key={skill}>
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="ui-stat-card">
                        <div className="ui-stat-top">
                            <span className="ui-stat-label">Questions Attempted</span>
                            <div className="ui-stat-icon info">
                                <MessageSquare size={18} />
                            </div>
                        </div>
                        <div className="ui-stat-value">{history.length}</div>
                        <span className="ui-stat-meta">Evaluated by AI</span>
                    </div>

                    <div className="ui-stat-card">
                        <div className="ui-stat-top">
                            <span className="ui-stat-label">Interview Status</span>
                            <div
                                className={`ui-stat-icon ${
                                    interview.completed ? "success" : "warning"
                                }`}
                            >
                                {interview.completed ? (
                                    <CheckCircle2 size={18} />
                                ) : (
                                    <Clock size={18} />
                                )}
                            </div>
                        </div>
                        <div className="ui-stat-value results-status-text">
                            {interview.completed ? "Completed" : "Incomplete"}
                        </div>
                        <span className="ui-stat-meta">
                            {interview.completed
                                ? "Ready for skill analysis"
                                : "Finish remaining questions"}
                        </span>
                    </div>
                </section>

                {/* Question-wise Breakdown */}
                <section className="ui-card">
                    <div className="ui-card-header">
                        <div>
                            <h3 className="ui-card-title">Question-wise Feedback</h3>
                            <p className="ui-card-subtitle">
                                Review each question, your submitted answer, and AI evaluation.
                            </p>
                        </div>
                        <span className="ui-badge ui-badge-neutral ui-num">
                            {history.length} {history.length === 1 ? "Question" : "Questions"}
                        </span>
                    </div>

                    {history.length === 0 ? (
                        <div className="results-empty-inline">
                            No answer history available for this interview yet.
                        </div>
                    ) : (
                        <div className="results-questions-list">
                            {history.map((item, index) => {
                                const qScore = item.evaluation?.score ?? item.score;
                                const hasScore = qScore !== undefined && qScore !== null;
                                const scoreTone =
                                    hasScore && qScore >= 75
                                        ? "ui-badge-success"
                                        : hasScore && qScore >= 50
                                          ? "ui-badge-warning"
                                          : "ui-badge-danger";

                                return (
                                    <article className="results-question-card" key={index}>
                                        <div className="results-q-head">
                                            <span className="ui-badge ui-badge-brand ui-num">
                                                Question {index + 1}
                                            </span>
                                            <span
                                                className={`ui-badge ${
                                                    hasScore ? scoreTone : "ui-badge-neutral"
                                                } ui-num`}
                                            >
                                                Score: {hasScore ? `${qScore}/100` : "N/A"}
                                            </span>
                                        </div>

                                        <p className="results-q-prompt">
                                            {item.question?.question ||
                                                item.question ||
                                                "Question details unavailable"}
                                        </p>

                                        <div className="results-q-block">
                                            <h4>Your Answer</h4>
                                            <p>
                                                {item.studentAnswer ||
                                                    item.answer ||
                                                    "No answer recorded"}
                                            </p>
                                        </div>

                                        <div className="results-q-block results-q-feedback">
                                            <h4>
                                                <Sparkles size={14} /> AI Evaluation
                                            </h4>
                                            <p>
                                                {item.evaluation?.feedback ||
                                                    item.feedback ||
                                                    "No feedback available"}
                                            </p>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    )}
                </section>
            </div>
        </AppShell>
    );
}

export default InterviewResults;
