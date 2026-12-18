import { useState } from "react";

// Right panel: shows the live form preview
function FormPreview({
  formTitle,
  formDescription,
  fields,
  selectedId,
  onSelectField,
  onDeleteField,
  onClearAll,
}) {
  // Store what the user types or selects in the preview
  const [answers, setAnswers] = useState({});

  const handleAnswerChange = (fieldId, value) => {
    setAnswers((prev) => ({
      ...prev,
      [fieldId]: value,
    }));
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
          <option value="">{field.placeholder}</option>
          {field.options.map((opt, i) => (
            <option key={i} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      );
    }

    if (field.type === "radio") {
      return (
        <div className="choice-group">
          {field.options.map((opt, i) => (
            <label key={i} className="choice-label">
              <input
                type="radio"
                name={field.id}
                value={opt}
                checked={value === opt}
                onChange={(e) => handleAnswerChange(field.id, e.target.value)}
              />
              {opt}
            </label>
          ))}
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
          {field.label}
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
          <button type="button" className="clear-btn" onClick={onClearAll}>
            Clear All
          </button>
        )}
      </div>

      <div className="form-box">
        <div className="form-title-box">
          <h3>{formTitle}</h3>
          <p>{formDescription}</p>
        </div>

        {fields.length === 0 ? (
          <p className="empty-text">
            No questions yet. Click a button on the left to add one.
          </p>
        ) : (
          fields.map((field) => (
            <div
              key={field.id}
              className={`question-card ${
                field.id === selectedId ? "active-card" : ""
              }`}
              onClick={() => onSelectField(field.id)}
            >
              <div className="question-header">
                <label className="question-label">
                  {field.type === "checkbox" ? "Checkbox" : field.label}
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
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default FormPreview;
