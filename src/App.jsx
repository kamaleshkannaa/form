import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import useLocalStorage from "./hooks/useLocalStorage";
import "./App.css";

const AUTH_STORAGE_KEY = "form_builder_user";

function App() {
  // Custom hook saves and loads the logged-in user in localStorage
  const [user, setUser] = useLocalStorage(AUTH_STORAGE_KEY, null);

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
        <Dashboard user={user} onLogout={handleLogout} />
      )}
    </div>
  );
}

export default App;
