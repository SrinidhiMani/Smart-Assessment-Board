import { useSelector } from "react-redux";
import { downloadCertificate } from "../utils/certificate";

export default function CertificatePage() {
  const result = useSelector((s) => s.exam.result);
  const user = useSelector((s) => s.auth.user);
  const subject = useSelector((s) => s.exam.selectedSubject);

  if (!result) return <div className="glass p-4">Complete exam to unlock certificate.</div>;

  return (
    <div className="glass p-6 space-y-4">
      <h2 className="text-2xl font-semibold">Certificate</h2>
      <p>Certificate ID: {result.certificateId}</p>
      <p>Issued to: {user?.name}</p>
      <p>Performance: {result.score}/{result.total} (Rank #{result.rank})</p>
      <button
        className="btn"
        onClick={() =>
          downloadCertificate({
            studentName: user?.name,
            subject,
            score: result.score,
            total: result.total,
            rank: result.rank,
            certificateId: result.certificateId,
          })
        }
      >
        Download PDF Certificate
      </button>
    </div>
  );
}

