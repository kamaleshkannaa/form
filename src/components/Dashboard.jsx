import { useReducer, useEffect } from "react";
import FieldComponents from "./FieldComponents";
import FormPreview from "./FormPreview";

const STORAGE_KEY = "my_google_form_fields";

// Reducer function to add, select, delete, or clear fields
function formReducer(state, action) {
  if (action.type === "ADD_FIELD") {
    const template = action.payload;
    const newField = {
      id: Date.now().toString(),
      type: template.type,
      label: template.defaultLabel,
      placeholder: template.defaultPlaceholder,
      required: false,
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

  if (action.type === "DELETE_FIELD") {
    const updatedFields = state.fields.filter(
      (item) => item.id !== action.payload
    );
    return {
      ...state,
      fields: updatedFields,
      selectedId: state.selectedId === action.payload ? null : state.selectedId,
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

  // Save fields to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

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
          <button type="button" className="btn-secondary" onClick={onLogout}>
            Logout
          </button>
        </div>
      </header>

      <main className="builder-container">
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
          />
        </div>

        
      </main>
    </div>
  );
}

export default Dashboard;
