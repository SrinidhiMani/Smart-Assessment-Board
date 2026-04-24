export default function QuestionNavigator({ questions, currentIndex, onJump }) {
  return (
    <div className="glass p-3">
      <h4 className="font-semibold mb-2">Question Navigator</h4>
      <div className="grid grid-cols-5 md:grid-cols-10 gap-2">
        {questions.map((q, idx) => (
          <button
            key={q.id}
            onClick={() => onJump(idx)}
            className={`rounded-lg py-1 text-sm ${
              idx === currentIndex
                ? "bg-cyan-500 text-slate-950"
                : Number.isInteger(q.selected)
                ? "bg-emerald-500/70"
                : "bg-white/10"
            }`}
          >
            {idx + 1}
          </button>
        ))}
      </div>
    </div>
  );
}

