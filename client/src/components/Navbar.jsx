import { Link, useNavigate } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";
import { logoutUser } from "../features/auth/authApi";

function Navbar() {
  const { user, setUser } = useAuthContext();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logoutUser();
    setUser(null);
    navigate("/login");
  };

  const initials = user?.name
    ?.split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <nav className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link
          to="/dashboard"
          className="font-display font-bold text-lg text-gray-900"
        >
          Opportuna
        </Link>

        <div className="hidden md:flex items-center gap-6">
          <Link
            to="/dashboard"
            className="text-sm font-medium text-gray-600 hover:text-brand-600"
          >
            Dashboard
          </Link>
          <Link
            to="/events"
            className="text-sm font-medium text-gray-600 hover:text-brand-600"
          >
            Opportunities
          </Link>
          <Link
            to="/teams"
            className="text-sm font-medium text-gray-600 hover:text-brand-600"
          >
            Teams
          </Link>
          <Link
            to="/profile"
            className="text-sm font-medium text-gray-600 hover:text-brand-600"
          >
            Profile
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center text-sm font-semibold">
            {initials}
          </div>
          <button
            onClick={handleLogout}
            className="text-sm font-medium text-gray-500 hover:text-gray-900"
          >
            Log out
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
