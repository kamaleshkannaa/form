import { useState } from "react";
import FormInput from "./FormInput";

// Regular expression for basic email validation
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Login({ onLogin }) {
  // Controlled component state stored in a single object
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  // Validation error messages per field
  const [errors, setErrors] = useState({});

  // Toggle for showing/hiding the password
  const [showPassword, setShowPassword] = useState(false);

  // Destructuring values from formData for easy access
  const { name, email, password } = formData;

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

  // Validate all fields before logging in
  const validateForm = () => {
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = "Full name is required.";
    } else if (name.trim().length < 2) {
      newErrors.name = "Full name must be at least 2 characters.";
    }

    if (!email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!EMAIL_REGEX.test(email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!password) {
      newErrors.password = "Password is required.";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters.";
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
      name: name.trim(),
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
          label="Full Name"
          name="name"
          type="text"
          value={name}
          onChange={handleChange}
          placeholder="Enter your full name"
          required
          error={errors.name}
        />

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
          placeholder="Minimum 6 characters"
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
