function TextAnswerInput({ answer, setAnswer, disabled }) {
    return (
        <div className="ui-field">
            <label className="ui-label" htmlFor="student-answer">
                Your Answer
            </label>

            <textarea
                id="student-answer"
                className="ui-textarea"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="Type your answer here. Explain your approach with examples..."
                rows={7}
                disabled={disabled}
            />

            <div className="session-answer-footer">
                <span className="ui-num">{answer.length} characters</span>
                <span>Be clear and explain your reasoning.</span>
            </div>
        </div>
    );
}

export default TextAnswerInput;
