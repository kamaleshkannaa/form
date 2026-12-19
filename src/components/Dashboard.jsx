import { useReducer, useEffect, useState } from "react";
import FieldComponents from "./FieldComponents";
import FormPreview from "./FormPreview";
import FieldConfig from "./FieldConfig";

const STORAGE_KEY = "my_google_form_fields";

// Reducer function to add, select, update, delete, or clear fields
function formReducer(state, action) {
  if (action.type === "ADD_FIELD") {
    const template = action.payload;
    const newField = {
      id: `q_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      type: template.type,
      label: template.defaultLabel,
      placeholder: template.defaultPlaceholder,
      required: false,
      minLength: "",
      maxLength: "",
      options: template.defaultOptions ? [...template.defaultOptions] : [],
    };

    return {
      ...state,
      fields: [...state.fields, newField],
      selectedId: newField.id,
    };
  }

  if (action.type === "SELECT_FIELD") {
    return {
      ...state,
      selectedId: action.payload,
    };
  }

  if (action.type === "UPDATE_FIELD") {
    const { id, updates } = action.payload;
    const updatedFields = state.fields.map((field) =>
      field.id === id ? { ...field, ...updates } : field
    );

    return {
      ...state,
      fields: updatedFields,
    };
  }

  if (action.type === "UPDATE_FORM_INFO") {
    const { key, value } = action.payload;
    return {
      ...state,
      [key]: value,
    };
  }

  if (action.type === "DELETE_FIELD") {
    const updatedFields = state.fields.filter(
      (item) => item.id !== action.payload
    );
    return {
      ...state,
      fields: updatedFields,
      selectedId:
        state.selectedId === action.payload
          ? updatedFields[0]?.id || null
          : state.selectedId,
    };
  }

  if (action.type === "CLEAR_ALL") {
    return {
      ...state,
      fields: [],
      selectedId: null,
    };
  }

  return state;
}

// Load saved fields from localStorage
function getInitialState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch {
      // Ignore invalid JSON
    }
  }

  return {
    formTitle: "Untitled Form",
    formDescription: "Form description goes here",
    fields: [],
    selectedId: null,
  };
}

// Dashboard component shown after the user logs in
function Dashboard({ user, onLogout }) {
  const [state, dispatch] = useReducer(formReducer, undefined, getInitialState);
  const [showJson, setShowJson] = useState(false);

  // Save fields to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  // Derived state: currently selected field object
  const selectedField = state.fields.find(
    (item) => item.id === state.selectedId
  );

  // Build clean JSON schema for export
  const formSchema = {
    title: state.formTitle,
    description: state.formDescription,
    fields: state.fields,
  };

  const handleExportJson = () => {
    const jsonText = JSON.stringify(formSchema, null, 2);
    const blob = new Blob([jsonText], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "form-schema.json";
    link.click();

    URL.revokeObjectURL(url);
    setShowJson(true);
  };

  return (
    <div className="dashboard-shell">
      <header className="top-bar">
        <div className="login-header" style={{ marginBottom: 0 }}>
          <div className="brand-icon">F</div>
          <h1 className="login-title">My Form Builder</h1>
        </div>

        <div className="user-area">
          <span className="user-badge">
            Welcome, <strong>{user.email}</strong>
          </span>
          <button
            type="button"
            className="btn-export"
            onClick={handleExportJson}
          >
            Export JSON
          </button>
          <button type="button" className="btn-secondary" onClick={onLogout}>
            Logout
          </button>
        </div>
      </header>

      <main className="builder-container">
        {showJson && (
          <div className="json-preview-box">
            <div className="json-preview-header">
              <strong>Exported Form JSON</strong>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setShowJson(false)}
              >
                Close
              </button>
            </div>
            <pre className="json-output">
              {JSON.stringify(formSchema, null, 2)}
            </pre>
          </div>
        )}

        <div className="builder-panels">
          <FieldComponents
            onAddField={(item) =>
              dispatch({ type: "ADD_FIELD", payload: item })
            }
          />

          <FormPreview
            formTitle={state.formTitle}
            formDescription={state.formDescription}
            fields={state.fields}
            selectedId={state.selectedId}
            onSelectField={(id) =>
              dispatch({ type: "SELECT_FIELD", payload: id })
            }
            onDeleteField={(id) =>
              dispatch({ type: "DELETE_FIELD", payload: id })
            }
            onClearAll={() => dispatch({ type: "CLEAR_ALL" })}
            onUpdateFormInfo={(key, value) =>
              dispatch({ type: "UPDATE_FORM_INFO", payload: { key, value } })
            }
          />
        </div>

        <FieldConfig
          selectedField={selectedField}
          onUpdateField={(id, updates) =>
            dispatch({ type: "UPDATE_FIELD", payload: { id, updates } })
          }
        />
      </main>
    </div>
  );
}

export default Dashboard;
