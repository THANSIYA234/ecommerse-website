import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { toFriendlyError } from "../../api/ApiClient";
import "./Auth.css";

const EMPTY_FORM = { email: "", password: "" };

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState(null);

  const updateField = (field) => (event) => {
    const { value } = event.target;
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.email.trim() || !form.password) {
      setError("Enter your email address and password.");
      return;
    }

    setStatus("submitting");
    setError(null);

    try {
      await login({ email: form.email.trim(), password: form.password });
      navigate(location.state?.from ?? "/account", { replace: true });
    } catch (err) {
      setError(toFriendlyError(err).message);
      setStatus("idle");
    }
  };

  return (
    <div className="page container auth-layout">
      <div className="auth-card">
        <h1>Welcome back</h1>
        <p className="auth-subtitle">Sign in to place orders and track them.</p>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          {error && (
            <div className="form-alert form-alert--error" role="alert">
              {error}
            </div>
          )}

          <div className="field">
            <label htmlFor="login-email">Email address</label>
            <input
              id="login-email"
              type="email"
              value={form.email}
              onChange={updateField("email")}
              placeholder="you@example.com"
              autoComplete="email"
            />
          </div>

          <div className="field">
            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              type="password"
              value={form.password}
              onChange={updateField("password")}
              placeholder="Your password"
              autoComplete="current-password"
            />
          </div>

          <button
            type="submit"
            className="button button--primary button--block"
            disabled={status === "submitting"}
          >
            {status === "submitting" ? "Signing in…" : "Sign in"}
          </button>
        </form>

        <p className="auth-switch">
          New to ShopNest? <Link to="/register">Create an account</Link>
        </p>
      </div>
    </div>
  );
}
