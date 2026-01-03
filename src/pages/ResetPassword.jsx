import { useState } from "react";
import { supabase } from "../supabase";
import { useNavigate } from "react-router-dom";

export default function ResetPassword() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const updatePassword = async (e) => {
    e.preventDefault();

    if (password !== confirm) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);
    setError("");

    const { error } = await supabase.auth.updateUser({
      password,
    });

    setLoading(false);

    if (error) {
      setError(error.message);
    } else {
      navigate("/");
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card slide-in">
        <h2 className="auth-title">Reset Password 🔑</h2>
        <p className="auth-subtitle">Enter your new password</p>

        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={updatePassword}>
          <div className="input-group password-group">
            <input
              type={show ? "text" : "password"}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <label>New Password</label>
            <span className="eye-icon" onClick={() => setShow(!show)}>
              {show ? "🙈" : "👁"}
            </span>
          </div>

          <div className="input-group">
            <input
              type={show ? "text" : "password"}
              required
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
            />
            <label>Confirm Password</label>
          </div>

          <button className="auth-btn" disabled={loading}>
            {loading ? <span className="spinner" /> : "Update Password"}
          </button>
        </form>
      </div>
    </div>
  );
}
