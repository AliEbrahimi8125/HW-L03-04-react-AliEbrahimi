import { Link } from "react-router-dom";

const PublicNavbar = () => (
  <nav className="flex justify-between items-center p-4 bg-slate-800 text-white">
    <Link to="/" className="font-bold text-indigo-400">
      ExpenseTracker
    </Link>
    <Link to="/login" className="text-sm hover:underline">
      Login
    </Link>
  </nav>
);

export default PublicNavbar;
