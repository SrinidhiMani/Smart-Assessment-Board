import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import {
  addAlert,
  setAttempt,
  setCurrentIndex,
  tick,
  updateQuestion,
} from "../store/examSlice";
import QuestionNavigator from "../components/QuestionNavigator";
import ProctorPanel from "../components/ProctorPanel";
import { useProctoring } from "../hooks/useProctoring";

export default function ExamPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { selectedSubject, attemptId, questions, currentIndex, timeLeft, alerts } = useSelector((s) => s.exam);
  const [secretCode, setSecretCode] = useState("");
  const [faceVerified, setFaceVerified] = useState(false);
  const [started, setStarted] = useState(Boolean(attemptId && questions.length));
  const [starting, setStarting] = useState(false);
  const [startError, setStartError] = useState("");

  const sendAlert = async (type, detail) => {
    dispatch(addAlert({ type, detail }));
    if (!attemptId) return;
    try {
      await api.post(`/exam/attempt/${attemptId}/proctor-event`, { type, detail });
    } catch {
      // ignore transient alert failures
    }
  };

  const { status } = useProctoring(sendAlert);

  useEffect(() => {
    const interval = setInterval(() => dispatch(tick()), 1000);
    return () => clearInterval(interval);
  }, [dispatch]);

  useEffect(() => {
    if (timeLeft === 0 && started) {
      navigate("/review");
    }
  }, [timeLeft, started, navigate]);

  const current = questions[currentIndex];
  const timeText = useMemo(() => `${Math.floor(timeLeft / 60)}:${String(timeLeft % 60).padStart(2, "0")}`, [timeLeft]);

  const beginExam = async () => {
    if (!selectedSubject) return alert("Please select a subject first.");
    setStartError("");
    setStarting(true);

    try {
      if (!faceVerified) {
        setStartError("Please complete face verification before starting.");
        return;
      }
      if (!secretCode.trim()) {
        setStartError("Please enter the exam secret code.");
        return;
      }

      try {
        await document.documentElement.requestFullscreen?.();
      } catch {
        // Continue if browser blocks fullscreen; server-side validation still applies.
      }

      const { data } = await api.post("/exam/start", {
        subject: selectedSubject,
        secretCode: secretCode.trim(),
        faceVerified,
      });

      dispatch(setAttempt(data));
      setStarted(true);
    } catch (error) {
      setStartError(error.response?.data?.message || "Unable to start exam. Please try again.");
    } finally {
      setStarting(false);
    }
  };

  const choose = async (idx) => {
    if (!current) return;
    dispatch(updateQuestion({ id: current.id, patch: { selected: idx } }));
    await api.put(`/exam/attempt/${attemptId}/answer`, {
      questionId: current.id,
      selected: idx,
      markedForReview: current.markedForReview,
    });
  };

  const toggleReview = async () => {
    if (!current) return;
    const patch = { markedForReview: !current.markedForReview };
    dispatch(updateQuestion({ id: current.id, patch }));
    await api.put(`/exam/attempt/${attemptId}/answer`, {
      questionId: current.id,
      selected: current.selected,
      markedForReview: patch.markedForReview,
    });
  };

  if (!started) {
    return (
      <div className="glass p-6 space-y-4">
        <h2 className="text-2xl font-semibold">Exam Home</h2>
        <p>Subject: {selectedSubject || "Not selected"}</p>
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={faceVerified} onChange={(e) => setFaceVerified(e.target.checked)} />
            Face verification completed
          </label>
          <input className="input max-w-xs" placeholder="Enter secret exam code" value={secretCode} onChange={(e) => setSecretCode(e.target.value)} />
          {startError && <p className="text-sm text-red-300">{startError}</p>}
        </div>
        <button className="btn" onClick={beginExam} disabled={starting}>
          {starting ? "Starting..." : "Start Secure Exam"}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <section className="glass p-4 flex justify-between items-center">
        <h2 className="text-xl font-semibold">Secure Exam Interface</h2>
        <p className="font-mono text-lg">Timer: {timeText}</p>
      </section>

      <QuestionNavigator questions={questions} currentIndex={currentIndex} onJump={(idx) => dispatch(setCurrentIndex(idx))} />

      {current && (
        <section className="glass p-5 space-y-3">
          <p className="text-sm text-cyan-200">Q{currentIndex + 1} | {current.difficulty} | {current.topic}</p>
          <h3 className="text-lg font-semibold">{current.question}</h3>
          <div className="grid gap-2">
            {current.options.map((opt, idx) => (
              <button
                key={opt}
                onClick={() => choose(idx)}
                className={`text-left p-3 rounded-xl border ${
                  current.selected === idx ? "bg-cyan-500 text-slate-950 border-cyan-300" : "border-white/20 hover:bg-white/10"
                }`}
              >
                {String.fromCharCode(65 + idx)}. {opt}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button className="btn-secondary" onClick={() => dispatch(setCurrentIndex(Math.max(0, currentIndex - 1)))}>Previous</button>
            <button className="btn-secondary" onClick={() => dispatch(setCurrentIndex(Math.min(questions.length - 1, currentIndex + 1)))}>Next</button>
            <button className="btn-secondary" onClick={toggleReview}>Mark for Review</button>
            <button className="btn" onClick={() => navigate("/review")}>Go to Review</button>
          </div>
        </section>
      )}

      <ProctorPanel status={status} alerts={alerts} />
    </div>
  );
}
