function InterviewQuestion({ question, questionNumber, totalQuestions }) {
    if (!question) {
        return (
            <div className="ui-card session-question-card">
                <p style={{ color: "var(--text-secondary)" }}>
                    Waiting for the next question...
                </p>
            </div>
        );
    }

    const difficulty = (question.difficulty || "medium").toLowerCase();
    const badgeTone =
        difficulty === "easy"
            ? "ui-badge-success"
            : difficulty === "hard"
              ? "ui-badge-danger"
              : "ui-badge-warning";

    const progress = totalQuestions
        ? Math.min(100, Math.round((questionNumber / totalQuestions) * 100))
        : 0;

    return (
        <section className="ui-card session-question-card">
            <div className="session-question-top">
                <span className="session-question-counter ui-num">
                    QUESTION {questionNumber} OF {totalQuestions}
                </span>

                <span
                    className={`ui-badge ${badgeTone}`}
                    style={{ textTransform: "capitalize" }}
                >
                    {question.difficulty || "Medium"}
                </span>
            </div>

            <div className="session-progress-track" aria-label={`Progress: ${progress}%`}>
                <div
                    className="session-progress-fill"
                    style={{ width: `${progress}%` }}
                />
            </div>

            <span className="ui-chip ui-chip-brand session-topic-chip">
                {question.topic || "General"}
            </span>

            <h2 className="session-question-text">{question.question}</h2>

            <p className="session-question-hint">
                Take your time and explain your reasoning clearly with examples.
            </p>
        </section>
    );
}

export default InterviewQuestion;
