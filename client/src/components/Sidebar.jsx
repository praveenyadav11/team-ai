import { Link, useLocation } from "react-router-dom";

const NAV_ITEMS = [
  {
    to: "/dashboard",
    label: "Dashboard",
    icon: (p) => (
      <svg
        {...p}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <rect x="3" y="3" width="7" height="7" rx="2" />
        <rect x="14" y="3" width="7" height="7" rx="2" />
        <rect x="3" y="14" width="7" height="7" rx="2" />
        <rect x="14" y="14" width="7" height="7" rx="2" />
      </svg>
    ),
  },
  {
    to: "/events",
    label: "Opportunities",
    icon: (p) => (
      <svg
        {...p}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7z" />
      </svg>
    ),
  },
  {
    to: "/teams",
    label: "Teams",
    icon: (p) => (
      <svg
        {...p}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <circle cx="9" cy="7" r="4" />
        <path d="M17 11a4 4 0 100-8 4 4 0 000 8z" />
        <path d="M2 21v-1a6 6 0 0112 0v1" />
        <path d="M14 13a6 6 0 016 6v1" />
      </svg>
    ),
  },
  {
    to: "/profile",
    label: "Profile",
    icon: (p) => (
      <svg
        {...p}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <circle cx="12" cy="8" r="4" />
        <path d="M4 20c0-4 3.5-7 8-7s8 3 8 7" />
      </svg>
    ),
  },
];

function Sidebar() {
  const location = useLocation();

  return (
    <aside className="hidden md:flex flex-col fixed top-6 left-6 bottom-6 w-20 glass-strong rounded-[24px] shadow-xl py-6 items-center justify-between z-20">
      <Link
        to="/dashboard"
        className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#6366F1] to-[#8B5CF6] flex items-center justify-center text-white font-bold text-sm shadow-lg"
      >
        O
      </Link>

      <nav className="flex flex-col gap-2">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => {
          const active = location.pathname.startsWith(to);
          return (
            <Link
              key={to}
              to={to}
              className={`group relative w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                active
                  ? "bg-gradient-to-br from-[#6366F1] to-[#8B5CF6] text-white shadow-lg"
                  : "text-gray-400 hover:bg-white/70 hover:text-[#6366F1]"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="absolute left-16 whitespace-nowrap bg-gray-900 text-white text-xs font-medium px-2.5 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-200 z-30">
                {label}
              </span>
            </Link>
          );
        })}
      </nav>

      <div className="w-8 h-8" />
    </aside>
  );
}

export default Sidebar;
