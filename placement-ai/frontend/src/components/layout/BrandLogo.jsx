import { GraduationCap } from "lucide-react";

function BrandLogo({ size = 20, as = "div", href, onClick }) {
    const content = (
        <>
            <span className="ui-brand-icon">
                <GraduationCap size={size} strokeWidth={2.2} />
            </span>
            <span>
                Placement <strong>360</strong>
            </span>
        </>
    );

    if (as === "a") {
        return (
            <a href={href} className="ui-brand" onClick={onClick}>
                {content}
            </a>
        );
    }

    return (
        <div
            className="ui-brand"
            onClick={onClick}
            style={onClick ? { cursor: "pointer" } : undefined}
        >
            {content}
        </div>
    );
}

export default BrandLogo;
