import { useEffect } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { useSelector } from "react-redux";
import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import SignupPage from "./pages/SignupPage";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import SubjectSelectionPage from "./pages/SubjectSelectionPage";
import InstructionsPage from "./pages/InstructionsPage";
import ExamPage from "./pages/ExamPage";
import ReviewPage from "./pages/ReviewPage";
import ResultsPage from "./pages/ResultsPage";
import CertificatePage from "./pages/CertificatePage";
import FeedbackPage from "./pages/FeedbackPage";
import ThankYouPage from "./pages/ThankYouPage";
import LogoutPage from "./pages/LogoutPage";
import AdminPage from "./pages/AdminPage";

function App() {
  const theme = useSelector((s) => s.ui.theme);

  useEffect(() => {
    if (theme === "light") {
      document.documentElement.classList.add("light");
    } else {
      document.documentElement.classList.remove("light");
    }
  }, [theme]);

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/login" element={<LoginPage />} />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="subjects" element={<SubjectSelectionPage />} />
        <Route path="instructions" element={<InstructionsPage />} />
        <Route path="exam" element={<ExamPage />} />
        <Route path="review" element={<ReviewPage />} />
        <Route path="results" element={<ResultsPage />} />
        <Route path="certificate" element={<CertificatePage />} />
        <Route path="feedback" element={<FeedbackPage />} />
        <Route path="thank-you" element={<ThankYouPage />} />
        <Route path="logout" element={<LogoutPage />} />
        <Route
          path="admin"
          element={
            <ProtectedRoute role="admin">
              <AdminPage />
            </ProtectedRoute>
          }
        />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;

