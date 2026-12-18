import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import {
  FaWallet,
  FaList,
  FaChartPie,
  FaBell,
  FaSignOutAlt,
} from "react-icons/fa";

const PrivateLayout = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const links = [
    { to: "/", label: "Dashboard", icon: <FaChartPie /> },
    { to: "/transactions", label: "Transactions", icon: <FaList /> },
    { to: "/wallets", label: "Wallets", icon: <FaWallet /> },
    { to: "/reminders", label: "Reminders", icon: <FaBell /> },
  ];

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex bg-slate-900 text-white">

      {/* Sidebar */}
      <aside className="bg-slate-800 p-2 md:p-4 flex flex-col w-16 md:w-56 transition-all duration-200 shrink-0">
        <nav className="flex flex-col gap-2 flex-1">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              title={l.label}
              className={`flex items-center gap-3 p-3 rounded transition justify-center md:justify-start ${
                pathname === l.to ? "bg-indigo-600" : "hover:bg-slate-700"
              }`}
            >
              {l.icon}
              <span className="hidden md:inline">{l.label}</span>
            </Link>
          ))}
        </nav>

        <button
          onClick={handleLogout}
          title="Logout"
          className="flex items-center gap-3 p-3 rounded hover:bg-red-600/40 text-red-300 transition mt-4 justify-center md:justify-start"
        >
          <FaSignOutAlt />
          <span className="hidden md:inline">Logout</span>
        </button>
      </aside>

      {/* Main */}
      <main className="flex-1 p-8 overflow-auto min-w-0">
        <div className="mb-6 text-xl font-bold text-indigo-400">ExpenseTracker</div>
        <Outlet />
      </main>
    </div>
  );
};

export default PrivateLayout;
