import React, { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { setSession } from "../../utils/auth";
import { getUsers } from "../../utils/mockUsers.js";
import { useToast } from "../../context/ToastContext"; 

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const location = useLocation();
  const { showToast, ToastComponent } = useToast();
  const from = (location.state && location.state.from) || { pathname: "/dashboard" };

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

    const users = getUsers();
    const matchedUser = users.find(
      (u) =>
        u.email.toLowerCase() === form.email.toLowerCase() &&
        u.password === form.password
    );

    if (!matchedUser) {
      showToast("❌ Invalid email or password.", "error");
      return;
    }

    const role = form.email === "admin@ticketpro.io" ? "admin" : "user";
    const fakeToken = btoa(`${form.email}:${Date.now()}`);
    setSession(fakeToken, role);

    showToast(`✅ Logged in as ${role}. Redirecting...`, "success");
    setTimeout(() => navigate(from.pathname, { replace: true }), 1000);
  }

  return (
    <main className="container auth-page" style={{ maxWidth: 900 }}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="login-email">Email</label>
          <input
            id="login-email"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            aria-describedby="login-email-error"
          />
          {errors.email && (
            <p id="login-email-error" className="error" aria-live="polite">
              {errors.email}
            </p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            required
            aria-describedby="login-password-error"
          />
          {errors.password && (
            <p id="login-password-error" className="error" aria-live="polite">
              {errors.password}
            </p>
          )}
        </div>

        <button type="submit" className="btn">
          Login
        </button>
      </form>

      <p style={{ marginTop: "1rem" }}>
        Don’t have an account? <Link to="/auth/signup">Sign up</Link>
      </p>

      {ToastComponent}
    </main>
  );
}