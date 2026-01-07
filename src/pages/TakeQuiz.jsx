import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "../supabase";

const QUESTION_TIME = 30; // ⏱ 30 seconds per question

export default function TakeQuiz() {
  const { id } = useParams(); // quiz_id
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME);
  const [loading, setLoading] = useState(true);
  const [finished, setFinished] = useState(false);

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
        setQuestions(
          (data || []).map((q) => ({
            id: q.id,
            question: q.question || "",
            options: Array.isArray(q.options) ? q.options : [],
            correct_index:
              typeof q.correct_index === "number" ? q.correct_index : -1,
          }))
        );
      }

      setLoading(false);
    };

    loadQuestions();
  }, [id]);

  /* ======================
     TIMER (PER QUESTION)
  ====================== */
  useEffect(() => {
    if (loading || finished) return;

    if (timeLeft === 0) {
      handleTimeout();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, loading, finished]);

  /* ======================
     TIMEOUT HANDLER
  ====================== */
  const handleTimeout = () => {
    // treat unanswered as wrong
    goToNextQuestion(score);
  };

  /* ======================
     NEXT / SUBMIT ANSWER
  ====================== */
  const handleNext = () => {
    if (selectedIndex === null || finished) return;

    let newScore = score;

    if (questions[currentIndex].correct_index === selectedIndex) {
      newScore += 1;
    }

    goToNextQuestion(newScore);
  };

  const goToNextQuestion = async (updatedScore) => {
    setScore(updatedScore);
    setSelectedIndex(null);
    setTimeLeft(QUESTION_TIME); // 🔄 reset timer

    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      finishQuiz(updatedScore);
    }
  };

  /* ======================
     FINISH QUIZ
  ====================== */
  const finishQuiz = async (finalScore) => {
    if (finished) return;
    setFinished(true);

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (user) {
      await supabase.from("quiz_attempts").insert({
        user_id: user.id,
        quiz_id: id,
        score: finalScore,
        total: questions.length,
      });
    }

    navigate("/result", {
      state: {
        score: finalScore,
        total: questions.length,
      },
    });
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
      {/* HEADER */}
      <p className="muted">
        Question {currentIndex + 1} of {questions.length}
      </p>

      <p className="muted">
        ⏱ Time Left: {timeLeft}s
      </p>

      {/* QUESTION */}
      <h2 style={{ marginBottom: 20 }}>{q.question}</h2>

      {/* OPTIONS */}
      {q.options.map((opt, idx) => (
        <button
          key={idx}
          disabled={finished}
          onClick={() => setSelectedIndex(idx)}
          style={{
            display: "block",
            width: "100%",
            marginBottom: 12,
            padding: "12px 16px",
            borderRadius: 10,
            border: "none",
            cursor: finished ? "not-allowed" : "pointer",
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

      {/* ACTION */}
      <button
        onClick={handleNext}
        disabled={selectedIndex === null || finished}
        style={{
          marginTop: 20,
          opacity: selectedIndex === null || finished ? 0.6 : 1,
        }}
      >
        {currentIndex + 1 === questions.length
          ? "Finish Quiz"
          : "Next Question"}
      </button>
    </div>
  );
}
