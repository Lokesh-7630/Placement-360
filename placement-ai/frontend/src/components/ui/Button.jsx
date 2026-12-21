import { LoaderCircle } from "lucide-react";
import "./Button.css";

export default function Button({
  children,
  variant = "primary",
  size = "md",
  type = "button",
  block = false,
  loading = false,
  disabled = false,
  startIcon,
  endIcon,
  className = "",
  ...buttonProps
}) {
  const classes = [
    "ui-button",
    `ui-button--${variant}`,
    `ui-button--${size}`,
    block && "ui-button--block",
    loading && "ui-button--loading",
    className,
  ].filter(Boolean).join(" ");

  return (
    <button
      {...buttonProps}
      type={type}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
    >
      {loading ? (
        <LoaderCircle className="ui-button__spinner" size={17} aria-hidden="true" />
      ) : startIcon ? (
        <span className="ui-button__icon" aria-hidden="true">{startIcon}</span>
      ) : null}
      <span className="ui-button__label">{children}</span>
      {!loading && endIcon ? <span className="ui-button__icon" aria-hidden="true">{endIcon}</span> : null}
    </button>
  );
}
