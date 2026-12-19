// Reusable controlled input component (uses destructuring and rest props)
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
  ...rest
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
          {...rest}
        />
        {rightElement}
      </div>

      {error && <p className="error-text">{error}</p>}
    </div>
  );
}

export default FormInput;
