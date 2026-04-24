import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import api from "../services/api";

export default function AdminPage() {
  const [monitoring, setMonitoring] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    api.get("/admin/monitoring").then((res) => setMonitoring(res.data.attempts));
    api.get("/admin/leaderboard").then((res) => setLeaderboard(res.data.leaderboard));

    const socket = io("http://localhost:5000", { query: { role: "admin" } });
    socket.on("proctor-alert", (payload) => {
      setAlerts((prev) => [payload, ...prev].slice(0, 20));
    });

    return () => socket.close();
  }, []);

  return (
    <div className="space-y-4">
      <section className="glass p-5">
        <h2 className="text-2xl font-semibold">Live Admin Monitoring Dashboard</h2>
        <div className="grid md:grid-cols-2 gap-3 mt-3 text-sm">
          {monitoring.map((m) => (
            <div key={m.attemptId} className="border border-white/20 rounded-lg p-3">
              <p className="font-semibold">{m.student?.name} - {m.subject}</p>
              <p>Suspicious Events: {m.suspiciousCount}</p>
              <p>Score: {m.score || 0}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="glass p-5">
        <h3 className="font-semibold">Real-time Suspicious Alerts</h3>
        <div className="text-sm mt-2 space-y-2 max-h-40 overflow-auto">
          {alerts.map((a, idx) => (
            <div key={idx} className="bg-red-500/20 rounded px-3 py-2">{a.type}: {a.detail}</div>
          ))}
          {alerts.length === 0 && <p>No live alerts yet.</p>}
        </div>
      </section>

      <section className="glass p-5">
        <h3 className="font-semibold">Leaderboard System</h3>
        <div className="text-sm mt-2 space-y-2">
          {leaderboard.map((l) => (
            <div key={`${l.rank}-${l.student}`} className="flex justify-between border-b border-white/20 pb-1">
              <span>#{l.rank} {l.student}</span>
              <span>{l.subject} {l.score}/{l.total}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

