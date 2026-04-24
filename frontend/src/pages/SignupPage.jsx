import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setAuth } from "../store/authSlice";
import { setLanguage } from "../store/uiSlice";
import api from "../services/api";
import i18n from "../utils/i18n";

export default function SignupPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "student",
    language: "en",
  });
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post("/auth/signup", form);
      dispatch(setAuth(data));
      dispatch(setLanguage(form.language));
      i18n.changeLanguage(form.language);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <form className="glass max-w-md w-full p-6 space-y-3" onSubmit={submit}>
        <h2 className="text-2xl font-semibold">Create Account</h2>
        {error && <p className="text-red-300 text-sm">{error}</p>}
        <input className="input" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className="input" placeholder="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input className="input" placeholder="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <select className="input" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
          <option value="student">Student</option>
          <option value="admin">Admin</option>
        </select>
        <select className="input" value={form.language} onChange={(e) => setForm({ ...form, language: e.target.value })}>
          <option value="en">English</option>
          <option value="hi">Hindi</option>
        </select>
        <button className="btn w-full" type="submit">
          Signup
        </button>
        <Link className="text-sm text-cyan-300" to="/login">
          Already have an account? Login
        </Link>
      </form>
    </div>
  );
}

