import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    AlertCircle,
    ArrowRight,
    Bot,
    Calendar,
    CheckCircle2,
    History,
    Target
} from "lucide-react";

import AppShell from "../components/layout/AppShell";
import { getInterviewHistory as getHistory } from "../services/interviewService";
import "./InterviewHistory.css";

function InterviewHistory() {
    const navigate = useNavigate();

    const [interviews, setInterviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const data = await getHistory();
                setInterviews(data.interviews || []);
            } catch (err) {
                setError(err.message || "Failed to load interview history.");
            } finally {
                setLoading(false);
            }
        };

        fetchHistory();
    }, []);

    const completedCount = interviews.filter((i) => i.completed).length;
    const averageScore =
        interviews.length > 0
            ? (
                  interviews.reduce(
                      (sum, interview) => sum + (interview.averageScore || 0),
                      0
                  ) / interviews.length
              ).toFixed(1)
            : "0.0";

    return (
        <AppShell
            title="Interview History"
            subtitle="Track every AI mock interview session and monitor your progress."
            headerActions={
                <button
                    type="button"
                    className="ui-btn ui-btn-primary ui-btn-sm"
                    onClick={() => navigate("/ai-interview")}
                >
                    <Bot size={15} /> New Interview
                </button>
            }
        >
            <div className="ui-stack">
                {loading && (
                    <>
                        <div className="ui-stats-grid">
                            {[1, 2, 3].map((n) => (
                                <div className="ui-stat-card" key={n}>
                                    <div className="ui-skeleton" style={{ height: 14, width: "55%" }} />
                                    <div className="ui-skeleton" style={{ height: 32, width: "35%" }} />
                                </div>
                            ))}
                        </div>
                        <div className="history-list">
                            {[1, 2, 3].map((n) => (
                                <div className="ui-card" key={n}>
                                    <div className="ui-skeleton" style={{ height: 64, width: "100%" }} />
                                </div>
                            ))}
                        </div>
                    </>
                )}

                {!loading && error && (
                    <div className="ui-state-box">
                        <div className="ui-state-icon danger">
                            <AlertCircle size={24} />
                        </div>
                        <h3>Could not load history</h3>
                        <p>{error}</p>
                    </div>
                )}

                {!loading && !error && interviews.length === 0 && (
                    <div className="ui-state-box">
                        <div className="ui-state-icon">
                            <History size={24} />
                        </div>
                        <h2>No Interviews Yet</h2>
                        <p>
                            Start your first AI mock interview to begin building
                            your performance history.
                        </p>
                        <button
                            type="button"
                            className="ui-btn ui-btn-primary"
                            onClick={() => navigate("/ai-interview")}
                        >
                            Start Mock Interview <ArrowRight size={16} />
                        </button>
                    </div>
                )}

                {!loading && !error && interviews.length > 0 && (
                    <>
                        <section className="ui-stats-grid">
                            <div className="ui-stat-card">
                                <div className="ui-stat-top">
                                    <span className="ui-stat-label">Total Interviews</span>
                                    <div className="ui-stat-icon brand">
                                        <History size={18} />
                                    </div>
                                </div>
                                <div className="ui-stat-value">{interviews.length}</div>
                                <span className="ui-stat-meta">All recorded sessions</span>
                            </div>

                            <div className="ui-stat-card">
                                <div className="ui-stat-top">
                                    <span className="ui-stat-label">Completed</span>
                                    <div className="ui-stat-icon success">
                                        <CheckCircle2 size={18} />
                                    </div>
                                </div>
                                <div className="ui-stat-value">{completedCount}</div>
                                <span className="ui-stat-meta">Finished mock rounds</span>
                            </div>

                            <div className="ui-stat-card">
                                <div className="ui-stat-top">
                                    <span className="ui-stat-label">Average Score</span>
                                    <div className="ui-stat-icon info">
                                        <Target size={18} />
                                    </div>
                                </div>
                                <div className="ui-stat-value">
                                    {averageScore}
                                    <small>/100</small>
                                </div>
                                <span className="ui-stat-meta">Across all interviews</span>
                            </div>
                        </section>

                        <section className="history-list">
                            {interviews.map((interview) => (
                                <article
                                    className="ui-card ui-card-interactive history-card"
                                    key={interview._id}
                                >
                                    <div className="history-card-icon">
                                        <Bot size={20} />
                                    </div>

                                    <div className="history-card-info">
                                        <div className="history-card-title-row">
                                            <h2>{interview.role}</h2>
                                            <span
                                                className={`ui-badge ${
                                                    interview.completed
                                                        ? "ui-badge-success"
                                                        : "ui-badge-warning"
                                                }`}
                                            >
                                                {interview.completed
                                                    ? "Completed"
                                                    : "In Progress"}
                                            </span>
                                        </div>

                                        <p className="history-card-date">
                                            <Calendar size={13} />
                                            {new Date(
                                                interview.createdAt
                                            ).toLocaleDateString(undefined, {
                                                year: "numeric",
                                                month: "short",
                                                day: "numeric"
                                            })}
                                        </p>

                                        {interview.skills?.length > 0 && (
                                            <div className="ui-chip-list">
                                                {interview.skills.map((skill, index) => (
                                                    <span className="ui-chip ui-chip-brand" key={index}>
                                                        {skill}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                    </div>

                                    <div className="history-card-right">
                                        <div className="history-card-score">
                                            <strong className="ui-num">
                                                {Math.round(interview.averageScore || 0)}
                                                <small>/100</small>
                                            </strong>
                                            <span>Score</span>
                                        </div>

                                        <button
                                            type="button"
                                            className="ui-btn ui-btn-secondary"
                                            onClick={() =>
                                                navigate(
                                                    `/interview-results/${interview._id}`
                                                )
                                            }
                                        >
                                            View Results <ArrowRight size={15} />
                                        </button>
                                    </div>
                                </article>
                            ))}
                        </section>
                    </>
                )}
            </div>
        </AppShell>
    );
}

export default InterviewHistory;
