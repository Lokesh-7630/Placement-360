
function InterviewQuestion({ question, questionNumber, totalQuestions }) {
    if (!question) {
        return (
            <div className="interview-question">
                <p>Waiting for the next question...</p>
            </div>
        );
    }

    return (
        <div className="interview-question">

            <div className="question-top">
                <span>QUESTION {questionNumber} OF {totalQuestions}</span>

                <span className={`difficulty-badge ${question.difficulty}`}>
                    {question.difficulty || "Medium"}
                </span>
            </div>

            <div className="question-progress">
                <div
                    className="question-progress-fill"
                    style={{
                        width: `${(questionNumber / totalQuestions) * 100}%`
                    }}
                />
            </div>

            <div className="question-content">

                <span className="question-topic">
                    {question.topic || "General"}
                </span>

                <h2>
                    {question.question}
                </h2>

                <p className="question-instruction">
                    Take your time and explain your answer clearly.
                </p>

            </div>

        </div>
    );
}

export default InterviewQuestion;
