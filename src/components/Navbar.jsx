import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../supabase";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  /* ======================
     Get user + listen auth
  ====================== */
  useEffect(() => {
    // Initial user
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user || null);
    });

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null);
    });

    return () => subscription.unsubscribe();
  }, []);

  /* ======================
     Logout
  ====================== */
  const logout = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  /* ======================
     Dark Mode (Persisted)
  ====================== */
  const toggleDark = () => {
    document.body.classList.toggle("dark");
    localStorage.setItem(
      "theme",
      document.body.classList.contains("dark") ? "dark" : "light"
    );
  };

  /* ======================
     Load Theme
  ====================== */
  useEffect(() => {
    const theme = localStorage.getItem("theme");
    if (theme === "dark") {
      document.body.classList.add("dark");
    }
  }, []);

  /* ======================
     Helpers
  ====================== */
  const avatar = user?.user_metadata?.avatar_url;
  const email = user?.email;
  const initials = email ? email.charAt(0).toUpperCase() : "?";

  return (
    <nav className="navbar">
      {/* ===== LEFT ===== */}
      <div className="nav-left">
        <span className="logo">🧠 Quiz Platform</span>
      </div>

      {/* ===== CENTER ===== */}
      <div className="nav-center">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/create-quiz">Create Quiz</Link>
      </div>

      {/* ===== RIGHT ===== */}
      <div className="nav-right">
        {/* Avatar / Email */}
        {avatar ? (
          <img
            src={avatar}
            alt="Profile"
            className="avatar"
            title={email}
          />
        ) : (
          <div className="avatar" title={email}>
            {initials}
          </div>
        )}

        {/* Dark Mode */}
        <button
          className="icon-btn"
          onClick={toggleDark}
          title="Toggle Dark Mode"
        >
          🌙
        </button>

        {/* Logout */}
        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </div>
    </nav>
  );
}
