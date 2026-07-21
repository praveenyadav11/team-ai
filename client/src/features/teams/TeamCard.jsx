import { Link } from "react-router-dom";

function TeamCard({ team }) {
  const fillPercent = (team.members.length / team.maxSize) * 100;
  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (fillPercent / 100) * circumference;

  return (
    <div className="group glass rounded-[24px] shadow-lg p-6 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1.5">
      <div className="flex justify-between items-start mb-3">
        <h3 className="font-semibold text-gray-900 group-hover:text-[#6366F1] transition-colors">
          {team.name}
        </h3>
        <div className="relative w-12 h-12 shrink-0">
          <svg width="48" height="48" className="-rotate-90">
            <circle
              cx="24"
              cy="24"
              r={radius}
              fill="none"
              stroke="#E4E4E7"
              strokeWidth="4"
            />
            <circle
              cx="24"
              cy="24"
              r={radius}
              fill="none"
              stroke="#6366F1"
              strokeWidth="4"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
              className="transition-all duration-500"
            />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-gray-700">
            {team.members.length}/{team.maxSize}
          </span>
        </div>
      </div>

      <p className="text-sm text-gray-500 line-clamp-2 mb-4">
        {team.description}
      </p>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {team.requiredSkills?.map((skill) => (
          <span
            key={skill}
            className="bg-gradient-to-r from-[#6366F1]/10 to-[#8B5CF6]/10 text-[#6366F1] text-xs font-medium px-2.5 py-1 rounded-full"
          >
            {skill}
          </span>
        ))}
      </div>

      <div className="flex justify-between items-center pt-4 border-t border-gray-100/70">
        <span className="text-xs text-gray-400">
          Led by {team.leader?.name}
        </span>
        <Link
          to={`/teams/${team._id}`}
          className="text-sm font-semibold text-[#6366F1] hover:text-[#8B5CF6] transition-colors"
        >
          View team →
        </Link>
      </div>
    </div>
  );
}

export default TeamCard;
