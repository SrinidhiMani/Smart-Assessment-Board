import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { logout } from "../store/authSlice";
import { resetExam } from "../store/examSlice";

export default function LogoutPage() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(logout());
    dispatch(resetExam());
  }, [dispatch]);

  return (
    <div className="glass p-8 text-center space-y-3">
      <h2 className="text-2xl font-semibold">Logged Out Securely</h2>
      <p>Session has been ended.</p>
      <Link className="btn inline-block" to="/login">Login Again</Link>
    </div>
  );
}

