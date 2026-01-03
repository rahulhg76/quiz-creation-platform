import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "../supabase";

export default function TakeQuiz() {
  const { id } = useParams(); // quiz_id
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(true);

  /* ======================
     LOAD QUESTIONS
  ====================== */
  useEffect(() => {
    const loadQuestions = async () => {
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
        const normalized = (data || []).map((q) => ({
          id: q.id,
          question: q.question || "",
          options: Array.isArray(q.options) ? q.options : [],
          correct_index:
            typeof q.correct_index === "number" ? q.correct_index : -1,
        }));

        setQuestions(normalized);
      }

      setLoading(false);
    };

    loadQuestions();
  }, [id]);

  /* ======================
     NEXT / SUBMIT ANSWER
  ====================== */
  const handleNext = async () => {
    if (selectedIndex === null) return;

    let newScore = score;

    if (questions[currentIndex].correct_index === selectedIndex) {
      newScore += 1;
    }

    setScore(newScore);
    setSelectedIndex(null);

    // NEXT QUESTION
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      // QUIZ FINISHED → SAVE RESULT
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        await supabase.from("quiz_attempts").insert({
          user_id: user.id,
          quiz_id: id,
          score: newScore,
          total: questions.length,
        });
      }

      // RESULT PAGE
      navigate("/result", {
        state: {
          score: newScore,
          total: questions.length,
        },
      });
    }
  };

  /* ======================
     UI STATES
  ====================== */
  if (loading) {
    return (
      <div className="container">
        <p className="subtitle">Loading quiz…</p>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="container">
        <h3>No questions available</h3>
        <button onClick={() => navigate("/dashboard")}>
          Back to Dashboard
        </button>
      </div>
    );
  }

  const q = questions[currentIndex];

  return (
    <div className="container">
      {/* PROGRESS */}
      <p className="muted">
        Question {currentIndex + 1} of {questions.length}
      </p>

      {/* QUESTION */}
      <h2 style={{ marginBottom: 20 }}>{q.question}</h2>

      {/* OPTIONS */}
      {q.options.map((opt, idx) => (
        <button
          key={idx}
          onClick={() => setSelectedIndex(idx)}
          style={{
            display: "block",
            width: "100%",
            marginBottom: 12,
            padding: "12px 16px",
            borderRadius: 10,
            border: "none",
            cursor: "pointer",
            textAlign: "left",
            background:
              selectedIndex === idx ? "#3a7ca5" : "#e2e8f0",
            color:
              selectedIndex === idx ? "#ffffff" : "#0f172a",
            fontWeight: selectedIndex === idx ? 600 : 400,
          }}
        >
          {opt}
        </button>
      ))}

      {/* ACTION BUTTON */}
      <button
        onClick={handleNext}
        disabled={selectedIndex === null}
        style={{
          marginTop: 20,
          opacity: selectedIndex === null ? 0.6 : 1,
        }}
      >
        {currentIndex + 1 === questions.length
          ? "Finish Quiz"
          : "Next Question"}
      </button>
    </div>
  );
}
