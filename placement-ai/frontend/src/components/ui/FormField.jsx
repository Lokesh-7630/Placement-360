import "./FormField.css";

function FieldFrame({ id, label, hint, error, leadingIcon, trailing, children, className = "" }) {
  const describedBy = [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean).join(" ") || undefined;
  return (
    <div className={["ui-field", className].filter(Boolean).join(" ")}>
      {label ? <label className="ui-field__label" htmlFor={id}>{label}</label> : null}
      <div className={["ui-field__control", leadingIcon && "ui-field__control--leading", trailing && "ui-field__control--trailing"].filter(Boolean).join(" ")}>
        {leadingIcon ? <span className="ui-field__leading-icon" aria-hidden="true">{leadingIcon}</span> : null}
        {children(describedBy)}
        {trailing ? <span className="ui-field__trailing">{trailing}</span> : null}
      </div>
      {hint ? <span className="ui-field__hint" id={`${id}-hint`}>{hint}</span> : null}
      {error ? <span className="ui-field__error" id={`${id}-error`}>{error}</span> : null}
    </div>
  );
}

export function TextField({ id, label, hint, error, leadingIcon, trailing, className = "", inputClassName = "", ...inputProps }) {
  const inputId = id || inputProps.name;
  return (
    <FieldFrame id={inputId} label={label} hint={hint} error={error} leadingIcon={leadingIcon} trailing={trailing} className={className}>
      {(describedBy) => (
        <input {...inputProps} id={inputId} className={["ui-field__input", inputClassName].filter(Boolean).join(" ")} aria-invalid={Boolean(error)} aria-describedby={describedBy} />
      )}
    </FieldFrame>
  );
}

export function SelectField({ id, label, hint, error, leadingIcon, className = "", selectClassName = "", children, options, ...selectProps }) {
  const selectId = id || selectProps.name;
  const optionContent = children ?? options?.map((option) => (
    <option value={option.value} key={option.value}>{option.label}</option>
  ));
  return (
    <FieldFrame id={selectId} label={label} hint={hint} error={error} leadingIcon={leadingIcon} className={className}>
      {(describedBy) => (
        <select {...selectProps} id={selectId} className={["ui-field__input", "ui-field__select", selectClassName].filter(Boolean).join(" ")} aria-invalid={Boolean(error)} aria-describedby={describedBy}>
          {optionContent}
        </select>
      )}
    </FieldFrame>
  );
}
