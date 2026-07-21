import { useState } from "react";
import { Link } from "react-router-dom";

const FIELD_LABELS = {
  bio: "Bio",
  college: "College",
  year: "Year",
  skills: "Skills",
  github: "GitHub",
  linkedin: "LinkedIn",
};

function ProfileCompletionRing({ profile }) {
  const [hovered, setHovered] = useState(false);
  const fields = Object.keys(FIELD_LABELS);

  const missing = fields.filter((f) => {
    const value = profile?.[f];
    return Array.isArray(value) ? value.length === 0 : !value;
  });

  const percentage = profile
    ? Math.round(((fields.length - missing.length) / fields.length) * 100)
    : 0;
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div
      className="relative inline-flex flex-col items-center"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <svg width="100" height="100" className="-rotate-90">
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke="#E4E4E7"
          strokeWidth="8"
        />
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke="url(#ringGradient)"
          strokeWidth="8"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-700 ease-out"
        />
        <defs>
          <linearGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6366F1" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>
        </defs>
      </svg>
      <span className="absolute top-9 text-lg font-bold text-gray-900">
        {percentage}%
      </span>

      {hovered && missing.length > 0 && (
        <div className="absolute top-full mt-2 w-48 glass-strong rounded-2xl shadow-xl p-3 z-30 animate-fade-in">
          <p className="text-xs font-semibold text-gray-700 mb-1.5">
            Still missing
          </p>
          <ul className="space-y-1">
            {missing.map((f) => (
              <li
                key={f}
                className="text-xs text-gray-500 flex items-center gap-1.5"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6]" />{" "}
                {FIELD_LABELS[f]}
              </li>
            ))}
          </ul>
          <Link
            to="/profile/setup"
            className="text-xs font-semibold text-[#6366F1] mt-2 inline-block"
          >
            Complete now →
          </Link>
        </div>
      )}
    </div>
  );
}

export default ProfileCompletionRing;
