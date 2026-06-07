export default function Field({ field, value, error, onChange }) {
  const fieldId = `field-${field.name}`;
  const errorId = `${fieldId}-error`;

  return (
    <div className={`field ${error ? "field--error" : ""}`}>
      <label htmlFor={fieldId}>
        {field.label}
        {field.required && <span aria-hidden="true"> *</span>}
      </label>

      {field.kind === "select" ? (
        <select
          id={fieldId}
          name={field.name}
          value={value}
          onChange={onChange}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
        >
          <option value="">Choisir une option</option>
          {field.options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={fieldId}
          inputMode={field.inputMode}
          name={field.name}
          placeholder={field.placeholder}
          type={field.type ?? "text"}
          value={value}
          onChange={onChange}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
        />
      )}

      {error && (
        <p className="field__error" id={errorId}>
          {error}
        </p>
      )}
    </div>
  );
}
