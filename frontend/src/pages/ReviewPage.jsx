import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { setResult, setReview } from "../store/examSlice";

export default function ReviewPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { attemptId, review } = useSelector((s) => s.exam);
  const [confirmReviewed, setConfirmReviewed] = useState(false);

  useEffect(() => {
    if (!attemptId) return;
    api.post(`/exam/attempt/${attemptId}/review`).then((res) => dispatch(setReview(res.data.status)));
  }, [attemptId, dispatch]);

  const submit = async () => {
    const { data } = await api.post(`/exam/attempt/${attemptId}/submit`, {
      confirmReviewed,
      submissionText: review.map((r) => `${r.question} ${r.selected}`).join(" "),
    });
    dispatch(setResult(data));
    navigate("/results");
  };

  return (
    <div className="glass p-5 space-y-4">
      <h2 className="text-2xl font-semibold">Review Answers</h2>
      <div className="grid md:grid-cols-2 gap-2">
        {review.map((r, idx) => (
          <div key={r.questionId} className="rounded-xl border border-white/20 p-3 text-sm">
            <p className="font-semibold">Q{idx + 1}</p>
            <p>{r.question}</p>
            <p className={r.status === "answered" ? "text-emerald-300" : "text-red-300"}>
              {r.status === "answered" ? "Answered" : "Not Answered"}
            </p>
            <p>Selected: {Number.isInteger(r.selected) ? String.fromCharCode(65 + r.selected) : "-"}</p>
          </div>
        ))}
      </div>
      <label className="flex gap-2 items-center text-sm">
        <input type="checkbox" checked={confirmReviewed} onChange={(e) => setConfirmReviewed(e.target.checked)} />
        I confirm I reviewed all answers
      </label>
      <button className="btn" disabled={!confirmReviewed} onClick={submit}>Final Submit</button>
    </div>
  );
}

