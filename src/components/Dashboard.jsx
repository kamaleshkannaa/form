// Dashboard component shown after the user logs in
function Dashboard({ user, onLogout }) {
  return (
    <div className="dashboard-shell">
      <header className="top-bar">
        <div className="login-header" style={{ marginBottom: 0 }}>
          <div className="brand-icon">F</div>
          <h1 className="login-title">Dynamic Form Builder</h1>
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

      <main className="placeholder-body">
        <h2>Login Complete!</h2>
        
      </main>
    </div>
  );
}

export default Dashboard;
