import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../store/uiSlice";

export default function ThemeToggle() {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.ui.theme);

  return (
    <button className="btn-secondary" onClick={() => dispatch(toggleTheme())}>
      {theme === "dark" ? "Light" : "Dark"} Mode
    </button>
  );
}

