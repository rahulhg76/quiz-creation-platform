import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import CreateQuiz from "./pages/CreateQuiz";
import TakeQuiz from "./pages/TakeQuiz";
import EditQuiz from "./pages/EditQuiz";
import AddQuestions from "./pages/AddQuestions";
import Result from "./pages/Result";
import Verified from "./pages/Verified";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";

import Navbar from "./components/Navbar";
import { useAuth } from "./context/AuthContext";

/* =========================
   Page Animation Wrapper
========================= */
const Page = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -12 }}
    transition={{ duration: 0.25, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);

/* =========================
   Protected Route
========================= */
function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return null; // prevents flicker / blank redirect
  }

  return user ? children : <Navigate to="/" replace />;
}

/* =========================
   App
========================= */
export default function App() {
  const location = useLocation();
  const { user } = useAuth();

  return (
    <>
      {/* Show navbar only when logged in */}
      {user && <Navbar />}

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          {/* ========== AUTH ========== */}
          <Route
            path="/"
            element={
              !user ? (
                <Page>
                  <Login />
                </Page>
              ) : (
                <Navigate to="/dashboard" replace />
              )
            }
          />

          <Route
            path="/register"
            element={
              !user ? (
                <Page>
                  <Register />
                </Page>
              ) : (
                <Navigate to="/dashboard" replace />
              )
            }
          />

          {/* ========== DASHBOARD ========== */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Page>
                  <Dashboard />
                </Page>
              </ProtectedRoute>
            }
          />

          {/* ========== QUIZ FLOW ========== */}
          <Route
            path="/create-quiz"
            element={
              <ProtectedRoute>
                <Page>
                  <CreateQuiz />
                </Page>
              </ProtectedRoute>
            }
          />

          <Route
            path="/add-questions/:id"
            element={
              <ProtectedRoute>
                <Page>
                  <AddQuestions />
                </Page>
              </ProtectedRoute>
            }
          />

          <Route
            path="/edit-quiz/:id"
            element={
              <ProtectedRoute>
                <Page>
                  <EditQuiz />
                </Page>
              </ProtectedRoute>
            }
          />

          <Route
            path="/take-quiz/:id"
            element={
              <ProtectedRoute>
                <Page>
                  <TakeQuiz />
                </Page>
              </ProtectedRoute>
            }
          />

          <Route
            path="/result"
            element={
              <ProtectedRoute>
                <Page>
                  <Result />
                </Page>
              </ProtectedRoute>
            }
          />

          {/* ========== OTHER ========== */}
          <Route path="/verified" element={<Page><Verified /></Page>} />
          <Route path="/forgot-password" element={<Page><ForgotPassword /></Page>} />
          <Route path="/reset-password" element={<Page><ResetPassword /></Page>} />

          {/* ========== FALLBACK ========== */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>
    </>
  );
}
