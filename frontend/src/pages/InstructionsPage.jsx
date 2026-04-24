import { useNavigate } from "react-router-dom";

export default function InstructionsPage() {
  const navigate = useNavigate();

  return (
    <div className="glass p-6 space-y-4">
      <h2 className="text-2xl font-semibold">Exam Instructions</h2>
      <ul className="list-disc pl-6 text-sm space-y-2 text-slate-200">
        <li>Webcam and microphone are mandatory throughout the exam.</li>
        <li>Fullscreen mode must stay active; exiting will raise an alert.</li>
        <li>Multiple faces, tab switching, and talking are treated as suspicious behavior.</li>
        <li>Secret code verification is required before starting.</li>
        <li>You can mark questions for review and revisit before final submission.</li>
      </ul>
      <button className="btn" onClick={() => navigate("/exam")}>Proceed to Exam Home</button>
    </div>
  );
}

