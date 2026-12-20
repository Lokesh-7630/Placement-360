import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    AlertCircle,
    ArrowRight,
    Bot,
    Calendar,
    CheckCircle2,
    Clock,
    GraduationCap,
    MessageSquare,
    Sparkles,
    Target,
    TrendingUp
} from "lucide-react";
import {
    Area,
    AreaChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis
} from "recharts";

import AppShell from "../components/layout/AppShell";
import ScoreRing from "../components/ui/ScoreRing";
import { getInterviewHistory } from "../services/interviewService";
import "./StudentDashboard.css";

function CustomTooltip({ active, payload, label }) {
    if (!active || !payload || !payload.length) return null;
    const item = payload[0].payload;
    return (
        <div className="dash-chart-tooltip">
            <span className="dash-tooltip-label">{item.role || label}</span>
            <strong className="ui-num">{Math.round(item.score)}/100</strong>
            <small>{item.dateLabel}</small>
        </div>
    );
}

function StudentDashboard() {
    const navigate = useNavigate();

    const [student, setStudent] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("user")) || {};
        } catch {
            return {};
        }
    });

    const [dashboard, setDashboard] = useState({
        totalInterviews: 0,
        completedInterviews: 0,
        averageScore: 0,
        totalQuestionsAttempted: 0
    });

    const [recentInterviews, setRecentInterviews] = useState([]);
    const [scoreTrend, setScoreTrend] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const token = localStorage.getItem("token");

                if (!token) {
                    navigate("/login");
                    return;
                }

                const response = await fetch(
                    "http://localhost:5000/api/students/me/dashboard",
                    {
                        method: "GET",
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const data = await response.json();

                if (!response.ok || !data.success) {
                    throw new Error(
                        data.message || "Failed to load dashboard."
                    );
                }

                setStudent(data.student);
                setDashboard(data.dashboard);
                setRecentInterviews(data.recentInterviews || []);

                localStorage.setItem(
                    "user",
                    JSON.stringify({
                        ...JSON.parse(localStorage.getItem("user") || "{}"),
                        ...data.student
                    })
                );

                // Fetch interview history silently for the Recharts score trend
                try {
                    const historyData = await getInterviewHistory();
                    const trendPoints = (historyData.interviews || [])
                        .filter((item) => item.completed || (item.averageScore ?? 0) > 0)
                        .slice()
                        .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
                        .slice(-10)
                        .map((item, idx) => ({
                            label: `#${idx + 1}`,
                            score: Math.round(item.averageScore || 0),
                            role: item.role || "Mock Interview",
                            dateLabel: item.createdAt
                                ? new Date(item.createdAt).toLocaleDateString(undefined, {
                                      month: "short",
                                      day: "numeric"
                                  })
                                : ""
                        }));
                    setScoreTrend(trendPoints);
                } catch {
                    // Non-critical chart fetch — silently skip
                }
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboard();
    }, [navigate]);

    const firstName = student.name?.split(" ")[0] || "Student";
    const avgScore = Math.round(dashboard.averageScore || 0);
    const scoreTag =
        avgScore >= 80
            ? "Excellent!"
            : avgScore >= 60
              ? "Good progress"
              : avgScore > 0
                ? "Keep improving"
                : "No score yet";

    return (
        <AppShell title="Dashboard Overview" userOverride={student}>
            <div className="ui-stack">
                {/* Welcome Banner */}
                <section className="dash-welcome-banner">
                    <div className="dash-welcome-copy">
                        <span className="dash-welcome-tag">
                            <Sparkles size={13} /> YOUR PLACEMENT JOURNEY
                        </span>
                        <h2>Welcome back, {firstName}!</h2>
                        <p>
                            Every mock interview you complete brings you one step
                            closer to your dream career.
                        </p>
                        <div className="dash-welcome-actions">
                            <button
                                type="button"
                                className="ui-btn ui-btn-white"
                                onClick={() => navigate("/ai-interview")}
                            >
                                Start AI Interview <ArrowRight size={16} />
                            </button>
                            <button
                                type="button"
                                className="dash-banner-ghost-btn"
                                onClick={() => navigate("/interview-history")}
                            >
                                View History
                            </button>
                        </div>
                    </div>

                    <div className="dash-welcome-visual" aria-hidden="true">
                        <div className="dash-welcome-ring">
                            <span>360°</span>
                            <small>READY</small>
                        </div>
                    </div>
                </section>

                {/* Loading state */}
                {loading && (
                    <>
                        <div className="ui-stats-grid">
                            {[1, 2, 3, 4].map((n) => (
                                <div className="ui-stat-card" key={n}>
                                    <div className="ui-skeleton" style={{ height: 14, width: "55%" }} />
                                    <div className="ui-skeleton" style={{ height: 32, width: "40%" }} />
                                    <div className="ui-skeleton" style={{ height: 12, width: "70%" }} />
                                </div>
                            ))}
                        </div>
                        <div className="dash-panels-grid">
                            <div className="ui-card">
                                <div className="ui-skeleton" style={{ height: 220, width: "100%" }} />
                            </div>
                            <div className="ui-card">
                                <div className="ui-skeleton" style={{ height: 220, width: "100%" }} />
                            </div>
                        </div>
                    </>
                )}

                {/* Error state */}
                {!loading && error && (
                    <div className="ui-state-box">
                        <div className="ui-state-icon danger">
                            <AlertCircle size={24} />
                        </div>
                        <h3>Could not load dashboard</h3>
                        <p>{error}</p>
                        <div className="ui-state-actions">
                            <button
                                type="button"
                                className="ui-btn ui-btn-primary"
                                onClick={() => window.location.reload()}
                            >
                                Retry
                            </button>
                        </div>
                    </div>
                )}

                {/* Loaded Content */}
                {!loading && !error && (
                    <>
                        {/* KPI Cards */}
                        <section className="ui-stats-grid" aria-label="Key metrics">
                            <div className="ui-stat-card">
                                <div className="ui-stat-top">
                                    <span className="ui-stat-label">Interviews Completed</span>
                                    <div className="ui-stat-icon brand">
                                        <CheckCircle2 size={18} />
                                    </div>
                                </div>
                                <div className="ui-stat-value">{dashboard.completedInterviews}</div>
                                <span className="ui-stat-meta">Keep practicing!</span>
                            </div>

                            <div className="ui-stat-card">
                                <div className="ui-stat-top">
                                    <span className="ui-stat-label">Average Score</span>
                                    <div className="ui-stat-icon info">
                                        <Target size={18} />
                                    </div>
                                </div>
                                <div className="ui-stat-value">
                                    {avgScore}
                                    <small>/100</small>
                                </div>
                                <span className="ui-stat-meta">{scoreTag}</span>
                            </div>

                            <div className="ui-stat-card">
                                <div className="ui-stat-top">
                                    <span className="ui-stat-label">Questions Attempted</span>
                                    <div className="ui-stat-icon success">
                                        <MessageSquare size={18} />
                                    </div>
                                </div>
                                <div className="ui-stat-value">{dashboard.totalQuestionsAttempted}</div>
                                <span className="ui-stat-meta">Across all sessions</span>
                            </div>

                            <div className="ui-stat-card">
                                <div className="ui-stat-top">
                                    <span className="ui-stat-label">Total Interviews</span>
                                    <div className="ui-stat-icon warning">
                                        <Clock size={18} />
                                    </div>
                                </div>
                                <div className="ui-stat-value">{dashboard.totalInterviews}</div>
                                <span className="ui-stat-meta">Including in-progress</span>
                            </div>
                        </section>

                        {/* Performance Overview & Trend Chart */}
                        <section className="dash-panels-grid">
                            <div className="ui-card">
                                <div className="ui-card-header">
                                    <div>
                                        <h3 className="ui-card-title">Score Trend</h3>
                                        <p className="ui-card-subtitle">
                                            Your recent mock interview scores
                                        </p>
                                    </div>
                                    <span className="ui-badge ui-badge-brand">
                                        <TrendingUp size={13} /> Progress
                                    </span>
                                </div>

                                {scoreTrend.length >= 2 ? (
                                    <div className="dash-chart-wrap">
                                        <ResponsiveContainer width="100%" height={220}>
                                            <AreaChart
                                                data={scoreTrend}
                                                margin={{ top: 8, right: 12, left: -18, bottom: 0 }}
                                            >
                                                <defs>
                                                    <linearGradient id="scoreAreaGrad" x1="0" y1="0" x2="0" y2="1">
                                                        <stop offset="5%" stopColor="#6d5ef1" stopOpacity={0.38} />
                                                        <stop offset="95%" stopColor="#6d5ef1" stopOpacity={0.02} />
                                                    </linearGradient>
                                                </defs>
                                                <CartesianGrid
                                                    strokeDasharray="3 3"
                                                    stroke="var(--chart-grid)"
                                                    vertical={false}
                                                />
                                                <XAxis
                                                    dataKey="dateLabel"
                                                    tick={{ fill: "var(--chart-axis)", fontSize: 12 }}
                                                    axisLine={false}
                                                    tickLine={false}
                                                />
                                                <YAxis
                                                    domain={[0, 100]}
                                                    tick={{ fill: "var(--chart-axis)", fontSize: 12 }}
                                                    axisLine={false}
                                                    tickLine={false}
                                                />
                                                <Tooltip content={<CustomTooltip />} />
                                                <Area
                                                    type="monotone"
                                                    dataKey="score"
                                                    stroke="var(--brand)"
                                                    strokeWidth={2.5}
                                                    fill="url(#scoreAreaGrad)"
                                                    dot={{ r: 4, fill: "var(--brand)", strokeWidth: 2, stroke: "var(--bg-surface)" }}
                                                    activeDot={{ r: 6 }}
                                                />
                                            </AreaChart>
                                        </ResponsiveContainer>
                                    </div>
                                ) : (
                                    <div className="dash-chart-empty">
                                        <div className="dash-chart-empty-icon">
                                            <TrendingUp size={20} />
                                        </div>
                                        <p>
                                            {scoreTrend.length === 1
                                                ? "Complete one more mock interview to unlock your score trend chart."
                                                : "Complete mock interviews to visualize your progress over time."}
                                        </p>
                                        <button
                                            type="button"
                                            className="ui-btn ui-btn-secondary ui-btn-sm"
                                            onClick={() => navigate("/ai-interview")}
                                        >
                                            Start Interview
                                        </button>
                                    </div>
                                )}
                            </div>

                            <div className="ui-card">
                                <div className="ui-card-header">
                                    <div>
                                        <h3 className="ui-card-title">Performance Summary</h3>
                                        <p className="ui-card-subtitle">
                                            Overall readiness snapshot
                                        </p>
                                    </div>
                                    <span className="ui-badge ui-badge-neutral">Live</span>
                                </div>

                                <div className="dash-performance-body">
                                    <ScoreRing
                                        value={avgScore}
                                        size={146}
                                        strokeWidth={11}
                                        label="Average score"
                                        sublabel={scoreTag}
                                    />

                                    <div className="dash-breakdown-list">
                                        <div className="dash-breakdown-row">
                                            <span className="dash-dot brand" />
                                            <span className="dash-breakdown-label">Completed Interviews</span>
                                            <strong className="ui-num">{dashboard.completedInterviews}</strong>
                                        </div>
                                        <div className="dash-breakdown-row">
                                            <span className="dash-dot info" />
                                            <span className="dash-breakdown-label">Questions Attempted</span>
                                            <strong className="ui-num">{dashboard.totalQuestionsAttempted}</strong>
                                        </div>
                                        <div className="dash-breakdown-row">
                                            <span className="dash-dot success" />
                                            <span className="dash-breakdown-label">Total Interviews</span>
                                            <strong className="ui-num">{dashboard.totalInterviews}</strong>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Student Profile Card & Recent Interviews */}
                        <section className="dash-lower-grid">
                            <div className="ui-card">
                                <div className="ui-card-header">
                                    <div>
                                        <h3 className="ui-card-title">Academic Profile</h3>
                                        <p className="ui-card-subtitle">Your saved student details</p>
                                    </div>
                                    <button
                                        type="button"
                                        className="ui-btn ui-btn-ghost ui-btn-sm"
                                        onClick={() => navigate("/student-profile")}
                                    >
                                        Edit <ArrowRight size={14} />
                                    </button>
                                </div>

                                <div className="dash-profile-list">
                                    <div className="dash-profile-row">
                                        <GraduationCap size={17} />
                                        <div>
                                            <span>Branch</span>
                                            <strong>{student.branch || "Not set"}</strong>
                                        </div>
                                    </div>
                                    <div className="dash-profile-row">
                                        <Calendar size={17} />
                                        <div>
                                            <span>Graduation Year</span>
                                            <strong className="ui-num">
                                                {student.graduationYear || "Not set"}
                                            </strong>
                                        </div>
                                    </div>
                                    <div className="dash-profile-skills">
                                        <span>Skills</span>
                                        {student.skills?.length ? (
                                            <div className="ui-chip-list">
                                                {student.skills.map((skill) => (
                                                    <span className="ui-chip ui-chip-brand" key={skill}>
                                                        {skill}
                                                    </span>
                                                ))}
                                            </div>
                                        ) : (
                                            <p className="dash-muted-text">No skills added yet</p>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="ui-card">
                                <div className="ui-card-header">
                                    <div>
                                        <h3 className="ui-card-title">Recent Interviews</h3>
                                        <p className="ui-card-subtitle">Click any session to review results</p>
                                    </div>
                                    <button
                                        type="button"
                                        className="ui-btn ui-btn-ghost ui-btn-sm"
                                        onClick={() => navigate("/interview-history")}
                                    >
                                        View all <ArrowRight size={14} />
                                    </button>
                                </div>

                                {recentInterviews.length > 0 ? (
                                    <div className="dash-recent-list">
                                        {recentInterviews.map((interview) => (
                                            <button
                                                type="button"
                                                className="dash-recent-card"
                                                key={interview.interviewId}
                                                onClick={() =>
                                                    navigate(`/interview-results/${interview.interviewId}`)
                                                }
                                            >
                                                <div className="dash-recent-icon">
                                                    <Bot size={18} />
                                                </div>
                                                <div className="dash-recent-body">
                                                    <h4>{interview.role || "Mock Interview"}</h4>
                                                    <p>
                                                        Questions attempted:{" "}
                                                        <strong className="ui-num">
                                                            {interview.questionsAttempted}
                                                        </strong>
                                                    </p>
                                                </div>
                                                <span
                                                    className={`ui-badge ${
                                                        interview.completed
                                                            ? "ui-badge-success"
                                                            : "ui-badge-warning"
                                                    }`}
                                                >
                                                    {interview.completed ? "Completed" : "In Progress"}
                                                </span>
                                                <ArrowRight size={16} className="dash-recent-arrow" />
                                            </button>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="dash-recent-empty">
                                        <p>No interviews yet. Start your first AI mock interview!</p>
                                        <button
                                            type="button"
                                            className="ui-btn ui-btn-primary ui-btn-sm"
                                            onClick={() => navigate("/ai-interview")}
                                        >
                                            Start AI Interview <ArrowRight size={15} />
                                        </button>
                                    </div>
                                )}
                            </div>
                        </section>
                    </>
                )}
            </div>
        </AppShell>
    );
}

export default StudentDashboard;
