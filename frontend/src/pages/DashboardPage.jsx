import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import AIChatbot from "../components/AIChatbot";
import api from "../services/api";
import { setSubjects } from "../store/examSlice";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function DashboardPage() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const result = useSelector((state) => state.exam.result);

  useEffect(() => {
    api.get("/exam/subjects").then((res) => dispatch(setSubjects(res.data.subjects)));
  }, [dispatch]);

  const data = {
    labels: ["Completed", "Remaining"],
    datasets: [
      {
        data: [result ? result.score : 0, result ? Math.max(0, result.total - result.score) : 25],
        backgroundColor: ["#06b6d4", "#334155"],
      },
    ],
  };

  return (
    <div className="space-y-4">
      <section className="glass p-5 flex flex-col md:flex-row justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">Welcome, {user?.name}</h2>
          <p className="text-slate-300">Track adaptive exams, proctoring status, and transparent grading.</p>
        </div>
        <div className="flex gap-2">
          <Link to="/subjects" className="btn">Choose Subject</Link>
          <Link to="/admin" className="btn-secondary">Admin Monitor</Link>
        </div>
      </section>
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="glass p-5">
          <h3 className="font-semibold mb-2">Performance Snapshot</h3>
          <div className="max-w-xs mx-auto">
            <Doughnut data={data} />
          </div>
        </div>
        <AIChatbot />
      </section>
    </div>
  );
}

