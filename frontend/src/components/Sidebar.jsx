import { NavLink } from "react-router-dom";

const links = [
  ["/dashboard", "Dashboard"],
  ["/subjects", "Subjects"],
  ["/instructions", "Instructions"],
  ["/exam", "Exam"],
  ["/review", "Review"],
  ["/results", "Results"],
  ["/certificate", "Certificate"],
  ["/feedback", "Feedback"],
  ["/admin", "Admin"],
];

export default function Sidebar() {
  return (
    <aside className="glass w-full md:w-64 p-4 space-y-3">
      <h2 className="text-xl font-semibold text-cyan-300">SAB</h2>
      {links.map(([to, label]) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            `block px-3 py-2 rounded-lg transition ${
              isActive ? "bg-cyan-500 text-slate-950" : "hover:bg-white/10"
            }`
          }
        >
          {label}
        </NavLink>
      ))}
    </aside>
  );
}

