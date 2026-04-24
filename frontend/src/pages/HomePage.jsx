import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function HomePage() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen p-6 flex items-center justify-center">
      <section className="glass max-w-3xl p-8 space-y-5 text-center">
        <h1 className="text-4xl font-bold text-cyan-300">{t("welcome")}</h1>
        <p className="text-lg text-slate-200">{t("subtitle")}</p>
        <p className="text-sm text-slate-300">
          IoT proctoring, adaptive AI exams, transparent results, blockchain-backed records.
        </p>
        <div className="flex justify-center gap-3">
          <Link to="/signup" className="btn">
            Signup
          </Link>
          <Link to="/login" className="btn-secondary">
            Login
          </Link>
        </div>
      </section>
    </div>
  );
}

