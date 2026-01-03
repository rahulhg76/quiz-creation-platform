import { useLocation, useNavigate } from "react-router-dom";

export default function Result() {
  const navigate = useNavigate();
  const { state } = useLocation();

  /* ======================
     SAFETY FALLBACK
  ====================== */
  if (!state || state.score === undefined) {
    return (
      <div className="container">
        <div className="card" style={{ textAlign: "center" }}>
          <h2>No Result Found</h2>
          <p className="muted">
            Please complete a quiz to view results.
          </p>
          <button onClick={() => navigate("/dashboard")}>
            Go to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const { score, total } = state;
  const percentage = Math.round((score / total) * 100);

  const message =
    percentage >= 80
      ? "Excellent work 🚀"
      : percentage >= 60
      ? "Good job 👍"
      : "Keep practicing 💪";

  /* ======================
     UI
  ====================== */
  return (
    <div className="container">
      <div className="dashboard-hero">
        <h2>🎉 Quiz Completed</h2>
        <p className="subtitle">Here’s how you performed</p>
      </div>

      <div
        className="card"
        style={{
          textAlign: "center",
          padding: "32px",
        }}
      >
        {/* SCORE */}
        <h3>
          Score
        </h3>

        <h1 style={{ fontSize: "42px", margin: "12px 0" }}>
          {score} / {total}
        </h1>

        {/* PERCENTAGE */}
        <div
          style={{
            fontSize: "48px",
            fontWeight: "700",
            margin: "16px 0",
            color:
              percentage >= 70 ? "#16a34a" : "#dc2626",
          }}
        >
          {percentage}%
        </div>

        <p className="muted" style={{ marginBottom: "22px" }}>
          {message}
        </p>

        {/* ACTIONS */}
        <div style={{ display: "flex", gap: "14px", justifyContent: "center" }}>
          <button onClick={() => navigate("/dashboard")}>
            🏠 Dashboard
          </button>

          <button
            className="secondary"
            onClick={() => navigate(-1)}
          >
            🔁 Retry
          </button>
        </div>
      </div>
    </div>
  );
}
