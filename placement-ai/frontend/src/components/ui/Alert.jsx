import { AlertCircle, CheckCircle2, Info } from "lucide-react";
import "./Alert.css";

const icons = { error: AlertCircle, danger: AlertCircle, success: CheckCircle2, info: Info, warning: Info };

export default function Alert({ variant, tone, icon: Icon, children, className = "", role }) {
  const kind = variant || tone || "info";
  const ResolvedIcon = Icon || icons[kind] || Info;
  const resolvedRole = role || (kind === "error" || kind === "danger" ? "alert" : "status");
  return (
    <div className={["ui-alert", `ui-alert--${kind}`, className].filter(Boolean).join(" ")} role={resolvedRole}>
      <ResolvedIcon size={17} aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}
