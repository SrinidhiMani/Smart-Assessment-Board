import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";
import api from "../services/api";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

export default function ResultsPage() {
  const result = useSelector((s) => s.exam.result);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    if (!result) return;
    api
      .post("/ai/feedback", {
        weakAreas: result.weakAreas,
        score: result.score,
        total: result.total,
      })
      .then((res) => setFeedback(res.data.feedback));
  }, [result]);

  if (!result) return <div className="glass p-4">No result found.</div>;

  const trendData = {
    labels: ["Score", "Target"],
    datasets: [
      {
        label: "Performance",
        data: [result.score, result.total],
        borderColor: "#06b6d4",
      },
    ],
  };

  return (
    <div className="space-y-4">
      <section className="glass p-5">
        <h2 className="text-2xl font-semibold">Result & Transparency</h2>
        <p>Score: {result.score}/{result.total}</p>
        <p>Rank: #{result.rank}</p>
        <p>Blockchain Hash: <span className="font-mono text-xs">{result.blockchainHash}</span></p>
        <p>Plagiarism Score: {result.plagiarismScore}%</p>
      </section>
      <section className="glass p-5">
        <h3 className="font-semibold mb-2">Correct Answer vs Student Answer</h3>
        <div className="space-y-2 max-h-64 overflow-auto text-sm">
          {result.details.map((d, idx) => (
            <div key={d.questionId} className="border border-white/20 rounded-lg p-2">
              <p className="font-semibold">Q{idx + 1}: {d.question}</p>
              <p>Student: {d.studentAnswer}</p>
              <p>Correct: {d.correctAnswer}</p>
              <p className="text-slate-300">Explanation: {d.explanation}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="grid md:grid-cols-2 gap-4">
        <div className="glass p-4"><Line data={trendData} /></div>
        <div className="glass p-4">
          <h4 className="font-semibold">Personalized Feedback</h4>
          <p className="text-sm mt-2">{feedback || "Generating..."}</p>
        </div>
      </section>
    </div>
  );
}

