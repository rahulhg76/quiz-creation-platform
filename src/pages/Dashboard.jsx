import { useEffect, useState } from "react";
import { supabase } from "../supabase";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const [quizzes, setQuizzes] = useState([]);
  const [attempts, setAttempts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedQuiz, setSelectedQuiz] = useState(null);

  /* ======================
     Load Dashboard Data
  ====================== */
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    await Promise.all([fetchQuizzes(), fetchAttempts()]);
    setLoading(false);
  };

  /* ======================
     Fetch Quizzes
  ====================== */
  const fetchQuizzes = async () => {
    const { data, error } = await supabase
      .from("quizzes")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error) {
      setQuizzes(data || []);
    }
  };

  /* ======================
     Fetch Attempts
  ====================== */
  const fetchAttempts = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    const { data, error } = await supabase
      .from("quiz_attempts")
      .select("id, score, total, attempted_at, quizzes(title)")
      .eq("user_id", user.id)
      .order("attempted_at", { ascending: false });

    if (!error) {
      setAttempts(data || []);
    }
  };

  /* ======================
     Delete Quiz
  ====================== */
  const confirmDelete = async () => {
    if (!selectedQuiz) return;

    await supabase.from("quizzes").delete().eq("id", selectedQuiz);

    setShowModal(false);
    setSelectedQuiz(null);
    fetchQuizzes();
  };

  /* ======================
     Stats
  ====================== */
  const totalAttempts = attempts.length;
  const totalScore = attempts.reduce((s, a) => s + a.score, 0);
  const totalQuestions = attempts.reduce((s, a) => s + a.total, 0);

  const avgScore =
    totalQuestions === 0
      ? "0%"
      : Math.round((totalScore / totalQuestions) * 100) + "%";

  /* ======================
     Loading State
  ====================== */
  if (loading) {
    return (
      <div className="container">
        <p className="subtitle">Loading dashboard…</p>
      </div>
    );
  }

  return (
    <div className="container">
      {/* ===== HERO ===== */}
      <div className="dashboard-hero">
        <h2>👋 Welcome Back</h2>
        <p className="subtitle">
          Track your quizzes, attempts, and performance
        </p>
      </div>

      {/* ===== STATS ===== */}
      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-icon">📘</span>
          <h3>{quizzes.length}</h3>
          <span>Total Quizzes</span>
        </div>

        <div className="stat-card">
          <span className="stat-icon">📝</span>
          <h3>{totalAttempts}</h3>
          <span>Total Attempts</span>
        </div>

        <div className="stat-card">
          <span className="stat-icon">🏆</span>
          <h3>{avgScore}</h3>
          <span>Average Score</span>
        </div>
      </div>

      {/* ===== ACTION ===== */}
      <Link to="/create-quiz">
        <button>➕ Create New Quiz</button>
      </Link>

      <hr />

      {/* ===== QUIZZES ===== */}
      <h3 className="section-title">🧠 Your Quizzes</h3>

      {quizzes.length === 0 ? (
        <p className="muted">No quizzes created yet</p>
      ) : (
        quizzes.map((quiz) => (
          <div className="card quiz-card" key={quiz.id}>
            <div className="card-left">
              <div className="card-icon">❓</div>
              <div>
                <h4>{quiz.title}</h4>
                <p className="muted">{quiz.description}</p>
              </div>
            </div>

            {/* ===== ACTIONS ===== */}
            <div className="quiz-actions">
              <Link to={`/take-quiz/${quiz.id}`}>
                <button>▶ Start</button>
              </Link>

              <Link to={`/edit-quiz/${quiz.id}`}>
                <button className="secondary">✏ Edit</button>
              </Link>

              <button
                className="secondary"
                onClick={() => {
                  setSelectedQuiz(quiz.id);
                  setShowModal(true);
                }}
              >
                🗑 Delete
              </button>
            </div>
          </div>
        ))
      )}

      <hr />

      {/* ===== ATTEMPTS ===== */}
      <h3 className="section-title">📈 Your Quiz Attempts</h3>

      {attempts.length === 0 ? (
        <p className="muted">You haven’t attempted any quizzes yet</p>
      ) : (
        attempts.map((a) => (
          <div className="card attempt-card" key={a.id}>
            <div>
              <h4>{a.quizzes?.title}</h4>
              <p className="muted">
                {new Date(a.attempted_at).toLocaleString()}
              </p>
            </div>

            <span className="score-badge">
              {a.score} / {a.total}
            </span>
          </div>
        ))
      )}

      {/* ===== DELETE MODAL ===== */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h4>Delete Quiz?</h4>
            <p className="muted">This action cannot be undone.</p>

            <button onClick={confirmDelete}>Yes, Delete</button>
            <button
              className="secondary"
              onClick={() => setShowModal(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
