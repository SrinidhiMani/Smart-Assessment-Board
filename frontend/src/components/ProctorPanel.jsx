export default function ProctorPanel({ status, alerts }) {
  return (
    <div className="glass p-4 space-y-3">
      <h3 className="font-semibold text-cyan-300">AI + IoT Proctoring</h3>
      <div className="grid grid-cols-2 gap-2 text-sm">
        <p>Webcam: {status.webcam ? "On" : "Off"}</p>
        <p>Mic: {status.mic ? "On" : "Off"}</p>
        <p>Fullscreen: {status.fullscreen ? "Yes" : "No"}</p>
        <p>Tab Active: {status.tabActive ? "Yes" : "No"}</p>
        <p>Faces: {status.faceCount}</p>
        <p>Emotion: {status.emotion}</p>
      </div>
      <div>
        <h4 className="text-sm font-semibold">Suspicious Activity Alerts</h4>
        <ul className="text-xs mt-2 space-y-1 max-h-28 overflow-auto">
          {alerts.slice(0, 5).map((a, idx) => (
            <li key={`${a.createdAt}-${idx}`} className="bg-red-500/20 rounded px-2 py-1">
              {a.type}: {a.detail}
            </li>
          ))}
          {alerts.length === 0 && <li className="text-slate-300">No alerts yet.</li>}
        </ul>
      </div>
    </div>
  );
}

