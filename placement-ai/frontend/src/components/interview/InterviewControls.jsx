import { Send, Square } from "lucide-react";

function InterviewControls({ onSubmit, onEnd, loading, disabled }) {
    return (
        <div className="session-controls">
            <button
                type="button"
                className="ui-btn ui-btn-primary ui-btn-lg"
                onClick={onSubmit}
                disabled={loading || disabled}
            >
                {loading ? (
                    <>
                        <span className="ui-spinner" /> Evaluating Answer...
                    </>
                ) : (
                    <>
                        <Send size={16} /> Submit Answer
                    </>
                )}
            </button>

            <button
                type="button"
                className="ui-btn ui-btn-secondary ui-btn-lg"
                onClick={onEnd}
                disabled={loading}
            >
                <Square size={14} /> End Interview
            </button>
        </div>
    );
}

export default InterviewControls;
