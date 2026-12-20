import { useId } from "react";

function ScoreRing({
    value = 0,
    size = 144,
    strokeWidth = 11,
    label = "Average score",
    sublabel
}) {
    const gradId = useId();
    const clamped = Math.max(0, Math.min(100, Number(value) || 0));
    const rounded = Math.round(clamped);
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (clamped / 100) * circumference;

    return (
        <div
            className="ui-score-ring"
            style={{ width: size, height: size, position: "relative", flexShrink: 0 }}
            role="img"
            aria-label={`${label}: ${rounded} out of 100`}
        >
            <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
                <defs>
                    <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="var(--brand)" />
                        <stop offset="100%" stopColor="var(--brand-light)" />
                    </linearGradient>
                </defs>
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    stroke="var(--bg-subtle)"
                    strokeWidth={strokeWidth}
                />
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    stroke={`url(#${gradId})`}
                    strokeWidth={strokeWidth}
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    style={{ transition: "stroke-dashoffset 0.7s ease" }}
                />
            </svg>
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    padding: "0 12px"
                }}
            >
                <span
                    className="ui-num"
                    style={{
                        fontSize: size >= 130 ? "26px" : "19px",
                        fontWeight: 800,
                        color: "var(--text-primary)",
                        lineHeight: 1.1,
                        letterSpacing: "-0.02em"
                    }}
                >
                    {rounded}
                    <small
                        style={{
                            fontSize: size >= 130 ? "13px" : "11px",
                            fontWeight: 600,
                            color: "var(--text-muted)"
                        }}
                    >
                        /100
                    </small>
                </span>
                {label && (
                    <span
                        style={{
                            fontSize: "11px",
                            color: "var(--text-muted)",
                            marginTop: "4px"
                        }}
                    >
                        {label}
                    </span>
                )}
                {sublabel && (
                    <span
                        style={{
                            fontSize: "10px",
                            color: "var(--success)",
                            marginTop: "2px",
                            fontWeight: 600
                        }}
                    >
                        {sublabel}
                    </span>
                )}
            </div>
        </div>
    );
}

export default ScoreRing;
