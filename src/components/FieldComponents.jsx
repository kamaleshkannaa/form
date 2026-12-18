// List of field buttons a user can add to the form
const fieldButtons = [
  {
    type: "text",
    label: "Short Text",
    defaultLabel: "Full Name",
    defaultPlaceholder: "Enter your answer",
  },
  {
    type: "email",
    label: "Email",
    defaultLabel: "Email Address",
    defaultPlaceholder: "Enter your email",
  },
  {
    type: "number",
    label: "Number",
    defaultLabel: "Phone Number",
    defaultPlaceholder: "Enter a number",
  },
  {
    type: "textarea",
    label: "Paragraph",
    defaultLabel: "Feedback",
    defaultPlaceholder: "Write your answer here",
  },
  {
    type: "select",
    label: "Dropdown",
    defaultLabel: "Select Option",
    defaultPlaceholder: "Choose one",
    defaultOptions: ["Option 1", "Option 2", "Option 3"],
  },
  {
    type: "radio",
    label: "Multiple Choice",
    defaultLabel: "Choose One",
    defaultPlaceholder: "",
    defaultOptions: ["Yes", "No", "Maybe"],
  },
  {
    type: "checkbox",
    label: "Checkbox",
    defaultLabel: "I agree to the terms",
    defaultPlaceholder: "",
  },
  {
    type: "date",
    label: "Date",
    defaultLabel: "Select Date",
    defaultPlaceholder: "",
  },
];

// Left panel: simple list of buttons to add fields
function FieldComponents({ onAddField }) {
  return (
    <div className="left-panel">
      <h2 className="section-title">Add Questions</h2>

      <div className="field-btn-list">
        {fieldButtons.map((item) => (
          <button
            key={item.type}
            type="button"
            className="field-btn"
            onClick={() => onAddField(item)}
          >
            <span>{item.label}</span>
            <span>+</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default FieldComponents;
