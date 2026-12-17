
function TextAnswerInput({ answer, setAnswer, disabled }) {
    return (
        <div className="text-answer-input">

            <label htmlFor="student-answer">
                Your Answer
            </label>

            <textarea
                id="student-answer"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="Type your answer here. Explain your approach with examples..."
                rows={7}
                disabled={disabled}
            />

            <div className="answer-footer">
                <span>
                    {answer.length} characters
                </span>

                <span>
                    Be clear and explain your reasoning.
                </span>
            </div>

        </div>
    );
}

export default TextAnswerInput;
