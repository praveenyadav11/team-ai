import { useNavigate } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";
import { logoutUser } from "../features/auth/authApi";

function TopBar({ title }) {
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
    <header className="sticky top-6 z-10 glass rounded-[24px] shadow-lg px-6 py-4 flex items-center justify-between mb-8 mx-6 md:ml-28 md:mr-6">
      <h1 className="font-semibold text-lg text-gray-900 tracking-tight">
        {title}
      </h1>
      <div className="flex items-center gap-4">
        <button
          onClick={handleLogout}
          className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors"
        >
          Log out
        </button>
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#6366F1] to-[#8B5CF6] text-white flex items-center justify-center text-sm font-semibold shadow-md">
          {initials}
        </div>
      </div>
    </header>
  );
}

export default TopBar;
