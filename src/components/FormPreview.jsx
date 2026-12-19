import { useState } from "react";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Right panel: shows the live form preview with editable title and submit validation
function FormPreview({
  formTitle,
  formDescription,
  fields,
  selectedId,
  onSelectField,
  onDeleteField,
  onClearAll,
  onUpdateFormInfo,
}) {
  // Store user answers, validation errors, and last submitted data
  const [answers, setAnswers] = useState({});
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  const handleAnswerChange = (fieldId, value) => {
    setAnswers((prev) => ({
      ...prev,
      [fieldId]: value,
    }));

    // Clear error as soon as the user updates this field
    if (errors[fieldId]) {
      setErrors((prev) => ({
        ...prev,
        [fieldId]: "",
      }));
    }

    if (submittedData) {
      setSubmittedData(null);
    }
  };

  // Validate all fields using required, minLength, maxLength, and email regex
  const validatePreviewForm = () => {
    const newErrors = {};

    fields.forEach((field) => {
      const rawValue = answers[field.id];
      const textValue = typeof rawValue === "string" ? rawValue.trim() : "";

      if (field.required) {
        if (field.type === "checkbox" && !rawValue) {
          newErrors[field.id] = "This checkbox is required.";
          return;
        }
        if (field.type !== "checkbox" && !textValue) {
          newErrors[field.id] = `${field.label || "This field"} is required.`;
          return;
        }
      }

      if (field.type === "email" && textValue && !EMAIL_REGEX.test(textValue)) {
        newErrors[field.id] = "Please enter a valid email address.";
        return;
      }

      if (field.minLength && textValue && textValue.length < Number(field.minLength)) {
        newErrors[field.id] = `Minimum ${field.minLength} characters required.`;
        return;
      }

      if (field.maxLength && textValue && textValue.length > Number(field.maxLength)) {
        newErrors[field.id] = `Maximum ${field.maxLength} characters allowed.`;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();

    if (!validatePreviewForm()) {
      return;
    }

    // Build a clean response object using each field's label
    const response = {};
    fields.forEach((field) => {
      response[field.label || field.type] = answers[field.id] ?? "";
    });

    setSubmittedData(response);
  };

  // Show the right HTML input based on field.type
  const renderInput = (field) => {
    const value = answers[field.id] || "";

    if (field.type === "textarea") {
      return (
        <textarea
          className="preview-input"
          rows={3}
          placeholder={field.placeholder}
          value={value}
          onChange={(e) => handleAnswerChange(field.id, e.target.value)}
        />
      );
    }

    if (field.type === "select") {
      return (
        <select
          className="preview-input"
          value={value}
          onChange={(e) => handleAnswerChange(field.id, e.target.value)}
        >
          <option value="">{field.placeholder || "Choose one"}</option>
          {field.options
            .filter((opt) => opt.trim() !== "")
            .map((opt, i) => (
              <option key={i} value={opt.trim()}>
                {opt.trim()}
              </option>
            ))}
        </select>
      );
    }

    if (field.type === "radio") {
      return (
        <div className="choice-group">
          {field.options
            .filter((opt) => opt.trim() !== "")
            .map((opt, i) => {
              const cleanOpt = opt.trim();
              return (
                <label key={i} className="choice-label">
                  <input
                    type="radio"
                    name={field.id}
                    value={cleanOpt}
                    checked={value === cleanOpt}
                    onChange={(e) => handleAnswerChange(field.id, e.target.value)}
                  />
                  {cleanOpt}
                </label>
              );
            })}
        </div>
      );
    }

    if (field.type === "checkbox") {
      return (
        <label className="choice-label">
          <input
            type="checkbox"
            checked={Boolean(answers[field.id])}
            onChange={(e) => handleAnswerChange(field.id, e.target.checked)}
          />
          <span>
            {field.label}
            {field.required && <span className="required-star">*</span>}
          </span>
        </label>
      );
    }

    return (
      <input
        type={field.type}
        className="preview-input"
        placeholder={field.placeholder}
        value={value}
        onChange={(e) => handleAnswerChange(field.id, e.target.value)}
      />
    );
  };

  return (
    <div className="right-panel">
      <div className="preview-top-row">
        <h2 className="section-title">Form Preview ({fields.length})</h2>
        {fields.length > 0 && (
          <button
            type="button"
            className="clear-btn"
            onClick={() => {
              onClearAll();
              setAnswers({});
              setErrors({});
              setSubmittedData(null);
            }}
          >
            Clear All
          </button>
        )}
      </div>

      <form className="form-box" onSubmit={handleFormSubmit} noValidate>
        <div className="form-title-box">
          <input
            type="text"
            className="form-title-input"
            value={formTitle}
            onChange={(e) => onUpdateFormInfo("formTitle", e.target.value)}
            placeholder="Form Title"
          />
          <input
            type="text"
            className="form-desc-input"
            value={formDescription}
            onChange={(e) =>
              onUpdateFormInfo("formDescription", e.target.value)
            }
            placeholder="Form description"
          />
        </div>

        {fields.length === 0 ? (
          <p className="empty-text">
            No questions yet. Click a button on the left to add one.
          </p>
        ) : (
          <>
            {fields.map((field) => (
              <div
                key={field.id}
                className={`question-card ${
                  field.id === selectedId ? "active-card" : ""
                }`}
                onClick={() => onSelectField(field.id)}
              >
                <div className="question-header">
                  <label className="question-label">
                    {field.type === "checkbox" ? (
                      "Checkbox"
                    ) : (
                      <>
                        {field.label || "Untitled Question"}
                        {field.required && (
                          <span className="required-star">*</span>
                        )}
                      </>
                    )}
                  </label>
                  <button
                    type="button"
                    className="delete-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteField(field.id);
                    }}
                  >
                    Remove
                  </button>
                </div>

                {renderInput(field)}

                {errors[field.id] && (
                  <p className="error-text">{errors[field.id]}</p>
                )}
              </div>
            ))}

            <button type="submit" className="btn-primary">
              Submit Form
            </button>
          </>
        )}

        {submittedData && (
          <div className="submit-success-box">
            <strong>Form submitted!</strong>
            <pre className="json-output">
              {JSON.stringify(submittedData, null, 2)}
            </pre>
          </div>
        )}
      </form>
    </div>
  );
}

export default FormPreview;
