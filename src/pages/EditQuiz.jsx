import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "../supabase";

export default function EditQuiz() {
  const { id } = useParams(); // quiz id
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  /* ======================
     LOAD QUESTIONS
  ====================== */
  useEffect(() => {
    fetchQuestions();
  }, [id]);

  const fetchQuestions = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("questions")
      .select("id, question, options, correct_index")
      .eq("quiz_id", id)
      .order("created_at", { ascending: true });

    if (error) {
      console.error("❌ Load error:", error);
      setQuestions([]);
    } else {
      setQuestions(
        (data || []).map((q) => ({
          id: q.id,
          question: q.question || "",
          options: Array.isArray(q.options)
            ? q.options
            : ["", "", "", ""],
          correct_index:
            typeof q.correct_index === "number" ? q.correct_index : 0,
        }))
      );
    }

    setLoading(false);
  };

  /* ======================
     UPDATE LOCAL STATE
  ====================== */
  const updateQuestion = (index, key, value) => {
    setQuestions((prev) =>
      prev.map((q, i) =>
        i === index ? { ...q, [key]: value } : q
      )
    );
  };

  const updateOption = (qIndex, oIndex, value) => {
    setQuestions((prev) =>
      prev.map((q, i) =>
        i === qIndex
          ? {
              ...q,
              options: q.options.map((o, j) =>
                j === oIndex ? value : o
              ),
            }
          : q
      )
    );
  };

  /* ======================
     SAVE QUESTION
  ====================== */
  const saveQuestion = async (q) => {
    setSavingId(q.id);

    const payload = {
      question: q.question.trim(),
      options: q.options.map((o) => o.trim()),
      correct_index: q.correct_index,
    };

    const { error } = await supabase
      .from("questions")
      .update(payload)
      .eq("id", q.id);

    setSavingId(null);

    if (error) {
      console.error("❌ Save error:", error);
      alert("Failed to save question");
    } else {
      alert("✅ Question saved");
      fetchQuestions(); // refresh from DB
    }
  };

  /* ======================
     DELETE QUESTION ✅
  ====================== */
  const deleteQuestion = async (qid) => {
    if (!window.confirm("Delete this question permanently?")) return;

    setDeletingId(qid);

    const { error } = await supabase
      .from("questions")
      .delete()
      .eq("id", qid);

    setDeletingId(null);

    if (error) {
      console.error("❌ Delete error:", error);
      alert("Failed to delete question");
    } else {
      fetchQuestions(); // refresh
    }
  };

  /* ======================
     UI STATES
  ====================== */
  if (loading) {
    return <div className="container">Loading questions…</div>;
  }

  return (
    <div className="container">
      <h2>Edit Quiz Questions</h2>

      {/* ADD QUESTION */}
      <button
        style={{ marginBottom: 20 }}
        onClick={() => navigate(`/add-questions/${id}`)}
      >
        ➕ Add Question
      </button>

      {questions.length === 0 && (
        <p className="muted">No questions yet. Add one above 👆</p>
      )}

      {questions.map((q, qi) => (
        <div className="card" key={q.id}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 8,
            }}
          >
            <h4>Question {qi + 1}</h4>

            {/* DELETE */}
            <button
              onClick={() => deleteQuestion(q.id)}
              disabled={deletingId === q.id}
              style={{
                background: "#fee2e2",
                color: "#991b1b",
                padding: "6px 10px",
                borderRadius: 6,
              }}
            >
              {deletingId === q.id ? "Deleting…" : "🗑 Delete"}
            </button>
          </div>

          {/* QUESTION */}
          <input
            value={q.question}
            onChange={(e) =>
              updateQuestion(qi, "question", e.target.value)
            }
            placeholder="Enter question"
            style={{ width: "100%", marginBottom: 12 }}
          />

          {/* OPTIONS */}
          {q.options.map((opt, oi) => (
            <div
              key={oi}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                marginBottom: 8,
              }}
            >
              <input
                value={opt}
                placeholder={`Option ${oi + 1}`}
                onChange={(e) =>
                  updateOption(qi, oi, e.target.value)
                }
                style={{ flex: 1 }}
              />

              <input
                type="radio"
                name={`correct-${q.id}`}
                checked={q.correct_index === oi}
                onChange={() =>
                  updateQuestion(qi, "correct_index", oi)
                }
              />
              Correct
            </div>
          ))}

          <button
            onClick={() => saveQuestion(q)}
            disabled={savingId === q.id}
            style={{ marginTop: 10 }}
          >
            {savingId === q.id ? "Saving…" : "💾 Save"}
          </button>
        </div>
      ))}

      <button onClick={() => navigate("/dashboard")}>⬅ Back</button>
    </div>
  );
}
