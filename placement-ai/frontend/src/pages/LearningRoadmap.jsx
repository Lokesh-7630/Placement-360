import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
    AlertCircle,
    ArrowLeft,
    BookOpen,
    Calendar,
    Code2,
    Compass,
    Info,
    ListChecks,
    Sparkles
} from "lucide-react";

import AppShell from "../components/layout/AppShell";
import { generateRoadmap } from "../services/interviewService";
import "./LearningRoadmap.css";

const DURATIONS = [
    { days: 7, label: "7 Days", note: "Focused sprint" },
    { days: 14, label: "14 Days", note: "Balanced plan" },
    { days: 30, label: "30 Days", note: "Deep mastery" }
];

function LearningRoadmap() {
    const { interviewId } = useParams();
    const navigate = useNavigate();

    const [durationDays, setDurationDays] = useState(7);
    const [roadmap, setRoadmap] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleGenerate = async () => {
        try {
            setLoading(true);
            setError("");
            setRoadmap(null);

            const data = await generateRoadmap(interviewId, durationDays);
            setRoadmap(data.roadmap);
        } catch (err) {
            setError(err.message || "Failed to generate roadmap.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <AppShell
            title="Learning Roadmap"
            subtitle="Your personalized AI study plan built around your interview performance."
        >
            <div className="ui-stack">
                <div className="ui-page-actions" style={{ marginBottom: 0 }}>
                    <button
                        type="button"
                        className="ui-btn ui-btn-secondary ui-btn-sm"
                        onClick={() => navigate(`/skill-gap-analysis/${interviewId}`)}
                    >
                        <ArrowLeft size={15} /> Skill Gap Analysis
                    </button>

                    {roadmap && (
                        <button
                            type="button"
                            className="ui-btn ui-btn-secondary ui-btn-sm"
                            onClick={() => setRoadmap(null)}
                        >
                            Change Duration
                        </button>
                    )}
                </div>

                {!roadmap && (
                    <section className="ui-card roadmap-setup-card">
                        <div className="roadmap-setup-icon">
                            <Compass size={26} />
                        </div>
                        <h2>Choose Your Learning Duration</h2>
                        <p>
                            Select how many days you want to prepare. We will
                            generate a structured day-by-day plan with clear
                            objectives, activities, and practice tasks.
                        </p>

                        <div className="roadmap-duration-grid">
                            {DURATIONS.map((opt) => (
                                <button
                                    key={opt.days}
                                    type="button"
                                    className={`roadmap-duration-option ${
                                        durationDays === opt.days ? "active" : ""
                                    }`}
                                    onClick={() => setDurationDays(opt.days)}
                                    disabled={loading}
                                >
                                    <Calendar size={18} />
                                    <strong className="ui-num">{opt.label}</strong>
                                    <span>{opt.note}</span>
                                </button>
                            ))}
                        </div>

                        <button
                            type="button"
                            className="ui-btn ui-btn-primary ui-btn-lg"
                            onClick={handleGenerate}
                            disabled={loading}
                        >
                            {loading ? (
                                <>
                                    <span className="ui-spinner" /> Generating Roadmap...
                                </>
                            ) : (
                                <>
                                    <Sparkles size={17} /> Generate My Roadmap
                                </>
                            )}
                        </button>
                    </section>
                )}

                {error && (
                    <div className="ui-alert ui-alert-error" role="alert">
                        <AlertCircle size={17} />
                        <span>{error}</span>
                    </div>
                )}

                {roadmap && (
                    <>
                        {(roadmap.isFallback || roadmap.analysisIsFallback) && (
                            <div className="ui-alert ui-alert-info" role="status">
                                <Info size={17} />
                                <div>
                                    <strong>Backup learning plan: </strong>
                                    {roadmap.isFallback
                                        ? "The AI service was temporarily unavailable, so this plan was built from your saved interview scores, weak areas, and target skills."
                                        : "The AI analysis service was temporarily unavailable. Your roadmap was still personalized using your saved interview feedback and target skills."}
                                </div>
                            </div>
                        )}

                        {/* Summary Banner */}
                        <section className="ui-card roadmap-summary-card">
                            <div className="roadmap-summary-top">
                                <span className="ui-badge ui-badge-brand">
                                    <Sparkles size={13} /> Your Learning Plan
                                </span>
                                <span className="ui-badge ui-badge-success ui-num">
                                    {roadmap.totalDays} Days Plan
                                </span>
                            </div>
                            <p>{roadmap.summary}</p>
                        </section>

                        {/* Day-by-Day Cards */}
                        <section className="roadmap-days-grid">
                            {roadmap.learningPlan.map((day) => (
                                <article className="roadmap-day-card" key={day.day}>
                                    <div className="roadmap-day-head">
                                        <span className="ui-badge ui-badge-brand ui-num">
                                            DAY {day.day}
                                        </span>
                                        <h3>{day.topic}</h3>
                                    </div>

                                    <div className="roadmap-day-body">
                                        <div className="roadmap-day-section">
                                            <h4>
                                                <BookOpen size={14} /> Learning Objective
                                            </h4>
                                            <p>{day.objective}</p>
                                        </div>

                                        <div className="roadmap-day-section">
                                            <h4>
                                                <ListChecks size={14} /> Activities
                                            </h4>
                                            <ul>
                                                {day.activities.map((activity, index) => (
                                                    <li key={index}>{activity}</li>
                                                ))}
                                            </ul>
                                        </div>

                                        <div className="roadmap-day-section roadmap-practice-box">
                                            <h4>
                                                <Code2 size={14} /> Practice Task
                                            </h4>
                                            <p>{day.practiceTask}</p>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </section>

                        {/* Final Advice */}
                        <section className="ui-card roadmap-advice-card">
                            <div className="roadmap-advice-head">
                                <Sparkles size={18} />
                                <h3>Final Career Advice</h3>
                            </div>
                            <p>{roadmap.finalAdvice}</p>
                        </section>
                    </>
                )}
            </div>
        </AppShell>
    );
}

export default LearningRoadmap;
