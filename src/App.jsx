import { useState, useEffect } from "react";
import Login from "./components/Login";
import "./App.css";

const AUTH_STORAGE_KEY = "form_builder_user";

function App() {
  // State lifting: App holds the logged-in user and shares it with child components
  const [user, setUser] = useState(() => {
    // Load saved user from LocalStorage on first render (JSON serialization)
    try {
      const savedUser = localStorage.getItem(AUTH_STORAGE_KEY);
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });

  // Sync user state with LocalStorage whenever user changes
  useEffect(() => {
    if (user) {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    }
  }, [user]);

  const handleLogin = (loggedInUser) => {
    setUser(loggedInUser);
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <div className="app-container">
      {!user ? (
        <Login onLogin={handleLogin} />
      ) : (
        <div className="dashboard-shell">
          <header className="top-bar">
            <div className="login-header" style={{ marginBottom: 0 }}>
              <div className="brand-icon">F</div>
              <h1 className="login-title">Dynamic Form Builder</h1>
            </div>

            <div className="user-area">
              <span className="user-badge">
                Welcome, <strong>{user.name}</strong>
              </span>
              <button type="button" className="btn-secondary" onClick={handleLogout}>
                Logout
              </button>
            </div>
          </header>

          <main className="placeholder-body">
            <h2>Login Complete!</h2>
            <p>
              Signed in as <strong>{user.email}</strong>. Ready for the next step: building the
              Dynamic Form Builder components.
            </p>
          </main>
        </div>
      )}
    </div>
  );
}

export default App;
