import { useState } from "react";
import { supabase } from "../supabase";
import { Link } from "react-router-dom";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const sendReset = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });

    setLoading(false);

    if (error) setError(error.message);
    else setMessage("Password reset link sent to your email.");
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">

        <h2 className="auth-title">
          Forgot Password <span role="img" aria-label="lock">🔒</span>
        </h2>
        <p className="auth-subtitle">
          Enter your email to receive a reset link
        </p>

        {error && <div className="auth-error">{error}</div>}
        {message && <p className="muted">{message}</p>}

        <form onSubmit={sendReset} className="auth-form">
          <div className="form-field">
            <label>Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={loading}
            />
          </div>

          <button className="auth-btn" disabled={loading}>
            {loading ? "Sending..." : "Send Reset Link"}
          </button>
        </form>

        <p className="auth-footer">
          Remember your password? <Link to="/">Login</Link>
        </p>
      </div>
    </div>
  );
}
