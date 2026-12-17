// Reusable controlled input component (Component Reusability + Destructuring + Spread operator)
function FormInput({
  label,
  name,
  type = "text",
  value,
  onChange,
  placeholder,
  required = false,
  error = "",
  rightElement = null,
}) {
  return (
    <div className="form-group">
      <label className="form-label" htmlFor={name}>
        {label}
        {required && <span className="required-star">*</span>}
      </label>

      <div className="input-wrapper">
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`form-input ${error ? "input-error" : ""}`}
        />
        {rightElement}
      </div>

      {error && <p className="error-text">{error}</p>}
    </div>
  );
}

export default FormInput;
