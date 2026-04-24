import { useState } from "react";
import api from "../services/api";

export default function AIChatbot() {
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("Ask me anything about your preparation.");

  const ask = async () => {
    if (!message.trim()) return;
    const { data } = await api.post("/ai/chat", { message });
    setReply(data.answer);
    setMessage("");
  };

  return (
    <div className="glass p-4 space-y-3">
      <h3 className="font-semibold text-cyan-300">AI Chatbot</h3>
      <p className="text-sm text-slate-200">{reply}</p>
      <div className="flex gap-2">
        <input
          className="input"
          placeholder="Ask your question"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button className="btn" onClick={ask}>
          Send
        </button>
      </div>
    </div>
  );
}

