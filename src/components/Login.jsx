import { useState } from "react";
import FormInput from "./FormInput";

// Regular expressions for email and strong password validation
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const STRONG_PASSWORD_REGEX =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

function Login({ onLogin }) {
  // Controlled component state stored in a single object
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  // Validation error messages per field
  const [errors, setErrors] = useState({});

  // Toggle for showing/hiding the password
  const [showPassword, setShowPassword] = useState(false);

  // Destructuring values from formData for easy access
  const { email, password } = formData;

  // Derived state: check if any error message currently exists
  const hasErrors = Object.values(errors).some((msg) => msg !== "");

  // Handle typing in any input using spread operator for immutable state update
  const handleChange = (e) => {
    const { name: fieldName, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [fieldName]: value,
    }));

    // Clear the field error as soon as the user starts fixing it
    if (errors[fieldName]) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        [fieldName]: "",
      }));
    }
  };

  // Validate email and strong password before logging in
  const validateForm = () => {
    const newErrors = {};

    if (!email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!EMAIL_REGEX.test(email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!password) {
      newErrors.password = "Password is required.";
    } else if (!STRONG_PASSWORD_REGEX.test(password)) {
      newErrors.password =
        "Password must be 8+ chars with uppercase, lowercase, number, and symbol.";
    }

    setErrors(newErrors);

    // Returns true if there are no errors
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    // Create a user object with a unique ID (Unique ID generation + Object manipulation)
    const loggedInUser = {
      id: Date.now().toString(),
      email: email.trim(),
      loggedInAt: new Date().toISOString(),
    };

    // Component communication: send user data up to App.jsx
    onLogin(loggedInUser);
  };

  return (
    <div className="login-card">
      <div className="login-header">
        <div className="brand-icon">F</div>
        <h1 className="login-title">Dynamic Form Builder</h1>
      </div>
      <p className="login-subtitle">Sign in to start building and previewing forms.</p>

      <form onSubmit={handleSubmit} noValidate>
        <FormInput
          label="Email"
          name="email"
          type="email"
          value={email}
          onChange={handleChange}
          placeholder="Enter email address"
          required
          error={errors.email}
        />

        <FormInput
          label="Password"
          name="password"
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={handleChange}
          placeholder="Enter a strong password"
          required
          error={errors.password}
          rightElement={
            <button
              type="button"
              className="toggle-password-btn"
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          }
        />

        <button type="submit" className="btn-primary">
          Sign In
        </button>

        {hasErrors && (
          <p className="error-text" style={{ textAlign: "center", marginTop: "10px" }}>
            Please fix the highlighted fields above.
          </p>
        )}
      </form>
    </div>
  );
}

export default Login;
