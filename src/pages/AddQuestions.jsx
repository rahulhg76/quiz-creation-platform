import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { supabase } from "../supabase";

export default function AddQuestions() {
  const { id } = useParams(); // quiz_id
  const navigate = useNavigate();

  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(["", "", "", ""]);
  const [correctIndex, setCorrectIndex] = useState(0);
  const [loading, setLoading] = useState(false);

  /* ======================
     Save Question
  ====================== */
  const saveQuestion = async () => {
    if (!question.trim()) {
      alert("Question cannot be empty");
      return;
    }

    if (options.some((o) => !o.trim())) {
      alert("All options are required");
      return;
    }

    setLoading(true);

    const { error } = await supabase.from("questions").insert({
      quiz_id: id,
      question: question.trim(),
      options: options.map((o) => o.trim()),
      correct_index: correctIndex,
    });

    setLoading(false);

    if (error) {
      console.error(error);
      alert("❌ Failed to save question");
      return;
    }

    // RESET FORM
    setQuestion("");
    setOptions(["", "", "", ""]);
    setCorrectIndex(0);
  };

  return (
    <div className="container">
      <h2>Add Question</h2>
      <p className="subtitle">Create questions for your quiz</p>

      <div className="card">
        {/* QUESTION */}
        <label className="muted">Question</label>
        <input
          placeholder="Enter the question"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          style={{ width: "100%", marginBottom: 18 }}
        />

        {/* OPTIONS */}
        <label className="muted">Options</label>

        {options.map((opt, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              marginBottom: 10,
            }}
          >
            <input
              type="radio"
              name="correct"
              checked={correctIndex === i}
              onChange={() => setCorrectIndex(i)}
            />

            <input
              placeholder={`Option ${i + 1}`}
              value={opt}
              onChange={(e) => {
                const updated = [...options];
                updated[i] = e.target.value;
                setOptions(updated);
              }}
              style={{ flex: 1 }}
            />

            <span className="muted">
              {correctIndex === i && "✔ Correct"}
            </span>
          </div>
        ))}

        {/* ACTIONS */}
        <div
          style={{
            display: "flex",
            gap: 12,
            marginTop: 20,
          }}
        >
          <button onClick={saveQuestion} disabled={loading}>
            {loading ? "Saving…" : "➕ Add Question"}
          </button>

          <button
            className="secondary"
            onClick={() => navigate(`/edit-quiz/${id}`)}
          >
            ✏ Edit Questions
          </button>

          <button
            className="secondary"
            onClick={() => navigate("/dashboard")}
          >
            ⬅ Finish
          </button>
        </div>
      </div>
    </div>
  );
}
