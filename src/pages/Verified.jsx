import { Link } from "react-router-dom";

export default function Verified() {
  return (
    <div className="auth-wrapper">
      <div className="auth-card fade-in">
        <h2>✅ Email Verified</h2>
        <p className="auth-subtitle">
          Your email has been verified successfully.
        </p>

        <Link to="/">
          <button className="auth-btn">Go to Login</button>
        </Link>
      </div>
    </div>
  );
}
