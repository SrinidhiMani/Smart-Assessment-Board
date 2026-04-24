import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setAuth } from "../store/authSlice";
import { setLanguage } from "../store/uiSlice";
import api from "../services/api";
import i18n from "../utils/i18n";

export default function LoginPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [form, setForm] = useState({ email: "", password: "", role: "student" });
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const { data } = await api.post("/auth/login", form);
      dispatch(setAuth(data));
      dispatch(setLanguage(data.user.language || "en"));
      i18n.changeLanguage(data.user.language || "en");
      navigate("/dashboard");
    } catch (error) {
      console.error("Login failed:", error);

      const backendMessage = error.response?.data?.message;
      const statusCode = error.response?.status;

      const isInvalidCredentials =
        statusCode === 401 || backendMessage === "Invalid credentials";

      setError(
        isInvalidCredentials
          ? "Invalid email or password"
          : "Unable to login. Please try again later."
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <form className="glass max-w-md w-full p-6 space-y-3" onSubmit={submit}>
        <h2 className="text-2xl font-semibold">Role-based Login</h2>
        {error && <p className="text-red-300 text-sm">{error}</p>}
        <input className="input" placeholder="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input className="input" placeholder="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <select className="input" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
          <option value="student">Student Login</option>
          <option value="admin">Admin Login</option>
        </select>
        <button className="btn w-full" type="submit">
          Login
        </button>
        <Link className="text-sm text-cyan-300" to="/signup">
          New user? Signup
        </Link>
      </form>
    </div>
  );
}

