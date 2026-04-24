import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { setSelectedSubject, setSummary, setSubjects } from "../store/examSlice";

export default function SubjectSelectionPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { subjects, selectedSubject, summary } = useSelector((state) => state.exam);
  const language = useSelector((state) => state.ui.language);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!subjects.length) {
      api.get("/exam/subjects").then((res) => dispatch(setSubjects(res.data.subjects)));
    }
  }, [subjects.length, dispatch]);

  const pickSubject = async (subject) => {
    dispatch(setSelectedSubject(subject));
    setLoading(true);
    const { data } = await api.post("/ai/summary", { subject, language });
    dispatch(setSummary(data.summary));
    setLoading(false);
  };

  return (
    <div className="space-y-4">
      <section className="glass p-5">
        <h2 className="text-2xl font-semibold">Subject Selection + Pre-Test AI Summary</h2>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
          {subjects.map((subject) => (
            <button
              className={`glass p-4 text-left ${selectedSubject === subject ? "ring-2 ring-cyan-400" : ""}`}
              key={subject}
              onClick={() => pickSubject(subject)}
            >
              <h3 className="text-lg font-semibold">{subject}</h3>
              <p className="text-sm text-slate-300">Adaptive 25-question AI exam</p>
            </button>
          ))}
        </div>
      </section>
      <section className="glass p-5 space-y-3">
        <h3 className="font-semibold">AI Generated Short Summary</h3>
        <p className="text-sm text-slate-200">{loading ? "Generating summary..." : summary || "Select a subject to view quick revision notes."}</p>
        <button className="btn" disabled={!selectedSubject} onClick={() => navigate("/instructions")}>Continue to Instructions</button>
      </section>
    </div>
  );
}

