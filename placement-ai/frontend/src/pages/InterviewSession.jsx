import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AlertCircle, CheckCircle2, Sparkles } from "lucide-react";

import BrandLogo from "../components/layout/BrandLogo";
import ThemeToggle from "../components/layout/ThemeToggle";
import InterviewQuestion from "../components/interview/InterviewQuestion";
import TextAnswerInput from "../components/interview/TextAnswerInput";
import InterviewControls from "../components/interview/InterviewControls";
import { submitAnswer } from "../services/interviewService";
import "./InterviewSession.css";

function InterviewSession() {
    const location = useLocation();
    const navigate = useNavigate();

    const {
        interviewId,
        role,
        totalQuestions,
        firstQuestion
    } = location.state || {};

    const [question, setQuestion] = useState(firstQuestion || null);
    const [questionNumber, setQuestionNumber] = useState(1);
    const [answer, setAnswer] = useState("");
    const [loading, setLoading] = useState(false);
    const [completed] = useState(false);
    const [evaluation, setEvaluation] = useState(null);
    const [error, setError] = useState("");

    const handleSubmit = async () => {
        if (!answer.trim()) {
            setError("Please enter your answer first.");
            return;
        }

        try {
            setLoading(true);
            setError("");

            const data = await submitAnswer(interviewId, answer);

            setEvaluation(data.evaluation || null);

            if (data.completed) {
                navigate(`/interview-results/${interviewId}`);
                return;
            }

            setQuestion(data.nextQuestion);
            setQuestionNumber((previous) => previous + 1);
            setAnswer("");
        } catch (err) {
            setError(err.message || "Unable to submit your answer.");
        } finally {
            setLoading(false);
        }
    };

    const handleEndInterview = () => {
        navigate("/dashboard");
    };

    if (!interviewId) {
        return (
            <div className="session-page">
                <header className="session-topbar">
                    <div className="session-topbar-inner">
                        <BrandLogo onClick={() => navigate("/dashboard")} />
                        <ThemeToggle />
                    </div>
                </header>
                <main className="session-main">
                    <div className="ui-state-box">
                        <div className="ui-state-icon danger">
                            <AlertCircle size={24} />
                        </div>
                        <h2>Interview session not found</h2>
                        <p>
                            Please configure and start a new AI mock interview
                            to begin your session.
                        </p>
                        <div className="ui-state-actions">
                            <button
                                type="button"
                                className="ui-btn ui-btn-primary"
                                onClick={() => navigate("/ai-interview")}
                            >
                                Start a New Interview
                            </button>
                            <button
                                type="button"
                                className="ui-btn ui-btn-secondary"
                                onClick={() => navigate("/dashboard")}
                            >
                                Back to Dashboard
                            </button>
                        </div>
                    </div>
                </main>
            </div>
        );
    }

    if (completed) {
        return (
            <div className="session-page">
                <header className="session-topbar">
                    <div className="session-topbar-inner">
                        <BrandLogo onClick={() => navigate("/dashboard")} />
                        <ThemeToggle />
                    </div>
                </header>
                <main className="session-main">
                    <div className="ui-state-box">
                        <div className="ui-state-icon">
                            <CheckCircle2 size={26} />
                        </div>
                        <h2>Interview Completed!</h2>
                        <p>
                            Congratulations! You have completed your {role} mock interview.
                        </p>
                        {evaluation?.score !== undefined && (
                            <span className="ui-badge ui-badge-success">
                                Last Answer Score: {evaluation.score}
                            </span>
                        )}
                        {evaluation?.feedback && <p>{evaluation.feedback}</p>}
                        <button
                            type="button"
                            className="ui-btn ui-btn-primary"
                            onClick={handleEndInterview}
                        >
                            Back to Dashboard
                        </button>
                    </div>
                </main>
            </div>
        );
    }

    return (
        <div className="session-page">
            <header className="session-topbar">
                <div className="session-topbar-inner">
                    <div className="session-brand-group">
                        <BrandLogo onClick={() => navigate("/dashboard")} />
                        <span className="session-role-divider" />
                        <div className="session-role-meta">
                            <strong>AI Mock Interview</strong>
                            <span>{role}</span>
                        </div>
                    </div>

                    <div className="session-topbar-right">
                        <span className="ui-badge ui-badge-brand ui-num">
                            Question {questionNumber} / {totalQuestions}
                        </span>
                        <ThemeToggle />
                    </div>
                </div>
            </header>

            <main className="session-main">
                <InterviewQuestion
                    question={question}
                    questionNumber={questionNumber}
                    totalQuestions={totalQuestions}
                />

                {evaluation && (
                    <div className="session-eval-card">
                        <div className="session-eval-top">
                            <span className="session-eval-title">
                                <Sparkles size={16} /> Previous Answer Evaluation
                            </span>
                            {evaluation.score !== undefined && (
                                <span className="ui-badge ui-badge-success ui-num">
                                    Score: {evaluation.score}/100
                                </span>
                            )}
                        </div>
                        {evaluation.feedback && <p>{evaluation.feedback}</p>}
                    </div>
                )}

                <div className="ui-card session-answer-card">
                    <TextAnswerInput
                        answer={answer}
                        setAnswer={setAnswer}
                        disabled={loading}
                    />

                    {error && (
                        <div className="ui-alert ui-alert-error session-error" role="alert">
                            <AlertCircle size={16} />
                            <span>{error}</span>
                        </div>
                    )}

                    <InterviewControls
                        onSubmit={handleSubmit}
                        onEnd={handleEndInterview}
                        loading={loading}
                        disabled={!answer.trim()}
                    />
                </div>
            </main>
        </div>
    );
}

export default InterviewSession;
