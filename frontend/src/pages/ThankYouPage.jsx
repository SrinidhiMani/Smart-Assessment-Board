import { Link } from "react-router-dom";

export default function ThankYouPage() {
  return (
    <div className="glass p-8 text-center space-y-3">
      <h2 className="text-3xl font-semibold text-cyan-300">Thank You</h2>
      <p>Your assessment and feedback have been recorded successfully.</p>
      <Link className="btn inline-block" to="/dashboard">Back to Dashboard</Link>
    </div>
  );
}

