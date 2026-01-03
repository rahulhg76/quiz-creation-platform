import { useState } from "react";
import { supabase } from "../supabase";
import { useNavigate } from "react-router-dom";

export default function CreateQuiz() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const createQuiz = async (e) => {
    e.preventDefault();
    if (loading) return;

    setLoading(true);
    setError("");

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setError("Not authenticated");
      setLoading(false);
      return;
    }

    const { error } = await supabase.from("quizzes").insert([
      {
        title,
        description,
        created_by: user.id,
      },
    ]);

    setLoading(false);

    if (error) {
      setError(error.message);
    } else {
      navigate("/dashboard");
    }
  };

  return (
    <div className="container">
      <div className="card create-quiz-card">
        <h2>Create New Quiz</h2>
        <p className="subtitle">Add quiz title and description</p>

        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={createQuiz} className="create-quiz-form">
          {/* QUIZ TITLE */}
          <div className="form-group">
            <label>Quiz Title</label>
            <input
              type="text"
              placeholder="e.g. JavaScript Basics"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              disabled={loading}
            />
          </div>

          {/* DESCRIPTION */}
          <div className="form-group">
            <label>Description (optional)</label>
            <textarea
              rows="3"
              placeholder="Short description about the quiz"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              disabled={loading}
            />
          </div>

          {/* ACTION */}
          <button className="primary-btn" disabled={loading}>
            {loading ? "Creating..." : "Create Quiz"}
          </button>
        </form>
      </div>
    </div>
  );
}
