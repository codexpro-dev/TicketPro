import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { addUser } from "../../utils/mockUsers.js";
import { setSession } from "../../utils/auth.js";
import { useToast } from "../../context/ToastContext"; 

export default function Signup() {
  const [form, setForm] = useState({ email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const { showToast } = useToast(); 

  function validateForm() {
    const newErrors = {};
    if (!form.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Invalid email format.";
    }
    if (!form.password.trim()) {
      newErrors.password = "Password is required.";
    } else if (form.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters.";
    }
    if (form.password !== form.confirm) {
      newErrors.confirm = "Passwords do not match.";
    }
    return newErrors;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validateForm();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const result = addUser(form.email, form.password);
    if (!result.success) {
      showToast(`❌ ${result.message}`, "error");
      return;
    }

    const fakeToken = btoa(`${form.email}:${Date.now()}`);
    setSession(fakeToken, "user"); // default role user

    showToast("✅ Signup successful! Redirecting...", "success");
    setTimeout(() => navigate("/dashboard", { replace: true }), 1000);
  }

  return (
    <main className="container auth-page" style={{ maxWidth: 900 }}>
      <h2>Sign Up</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="signup-email">Email</label>
          <input
            id="signup-email"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            className={errors.email ? "error" : ""}
            aria-describedby="signup-email-error"
          />
          {errors.email && (
            <p id="signup-email-error" className="error" aria-live="polite">
              {errors.email}
            </p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="signup-password">Password</label>
          <input
            id="signup-password"
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            required
            className={errors.password ? "error" : ""}
            aria-describedby="signup-password-error"
          />
          {errors.password && (
            <p id="signup-password-error" className="error" aria-live="polite">
              {errors.password}
            </p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="signup-confirm">Confirm Password</label>
          <input
            id="signup-confirm"
            type="password"
            name="confirm"
            value={form.confirm}
            onChange={handleChange}
            required
            className={errors.confirm ? "error" : ""}
            aria-describedby="signup-confirm-error"
          />
          {errors.confirm && (
            <p id="signup-confirm-error" className="error" aria-live="polite">
              {errors.confirm}
            </p>
          )}
        </div>

        <button type="submit" className="btn">
          Create Account
        </button>
      </form>

      <p style={{ marginTop: "1rem" }}>
        Already have an account? <Link to="/auth/login">Log in</Link>
      </p>
    </main>
  );
}
