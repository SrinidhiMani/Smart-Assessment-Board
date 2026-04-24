import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import api from "../services/api";

export default function FeedbackPage() {
  const navigate = useNavigate();
  const attemptId = useSelector((s) => s.exam.attemptId);
  const [rating, setRating] = useState(5);
  const [comments, setComments] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    await api.post("/feedback", { attemptId, rating, comments });
    navigate("/thank-you");
  };

  return (
    <form className="glass p-6 space-y-3" onSubmit={submit}>
      <h2 className="text-2xl font-semibold">Post-Test Feedback</h2>
      <label className="text-sm">Rating (1-5)</label>
      <input className="input" type="number" min="1" max="5" value={rating} onChange={(e) => setRating(Number(e.target.value))} />
      <textarea className="input min-h-28" placeholder="Share your comments" value={comments} onChange={(e) => setComments(e.target.value)} />
      <button className="btn" type="submit">Submit Feedback</button>
    </form>
  );
}

