import FormInput from "./FormInput";

// Bottom panel: edit settings for whichever question is selected
function FieldConfig({ selectedField, onUpdateField }) {
  if (!selectedField) {
    return (
      <div className="config-box">
        <h2 className="section-title">Question Settings</h2>
        <p className="empty-config-text">
          Click any question in the Form Preview to edit its label, placeholder,
          or validation rules.
        </p>
      </div>
    );
  }

  // Destructuring properties from the selected field
  const {
    id,
    type,
    label,
    placeholder = "",
    minLength = "",
    maxLength = "",
    required = false,
    options = [],
  } = selectedField;

  const hasLengthRules =
    type === "text" || type === "email" || type === "textarea" || type === "number";
  const hasPlaceholder = type !== "checkbox" && type !== "radio" && type !== "date";
  const hasOptions = type === "select" || type === "radio";

  // Helper to update a single property on the selected field
  const handleFieldChange = (key, value) => {
    onUpdateField(id, { [key]: value });
  };

  // Convert comma-separated text into an array of options
  const handleOptionsChange = (e) => {
    const rawText = e.target.value;
    const optionList = rawText.split(",").map((item) => item.trimStart());
    handleFieldChange("options", optionList);
  };

  return (
    <div className="config-box">
      <div className="config-header-row">
        <h2 className="section-title">Question Settings</h2>
        <span className="config-type-tag">Type: {type}</span>
      </div>

      <div className="config-grid">
        <FormInput
          label="Field Label"
          name={`label-${id}`}
          value={label}
          onChange={(e) => handleFieldChange("label", e.target.value)}
          placeholder="Enter question label"
        />

        {hasPlaceholder && (
          <FormInput
            label="Placeholder"
            name={`placeholder-${id}`}
            value={placeholder}
            onChange={(e) => handleFieldChange("placeholder", e.target.value)}
            placeholder="Enter placeholder text"
          />
        )}

        {hasLengthRules && (
          <>
            <FormInput
              label="Minimum Length"
              name={`min-${id}`}
              type="number"
              min="0"
              value={minLength}
              onChange={(e) => handleFieldChange("minLength", e.target.value)}
              placeholder="e.g. 3"
            />

            <FormInput
              label="Maximum Length"
              name={`max-${id}`}
              type="number"
              min="1"
              value={maxLength}
              onChange={(e) => handleFieldChange("maxLength", e.target.value)}
              placeholder="e.g. 50"
            />
          </>
        )}

        {hasOptions && (
          <div className="config-full-row">
            <FormInput
              label="Options (separated by comma)"
              name={`options-${id}`}
              value={options.join(",")}
              onChange={handleOptionsChange}
              placeholder="Option 1, Option 2, Option 3"
            />
          </div>
        )}
      </div>

      <label className="required-checkbox-row">
        <input
          type="checkbox"
          checked={required}
          onChange={(e) => handleFieldChange("required", e.target.checked)}
        />
        <span>Required field</span>
      </label>
    </div>
  );
}

export default FieldConfig;
