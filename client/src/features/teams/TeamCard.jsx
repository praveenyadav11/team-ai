import { Link } from "react-router-dom";

function TeamCard({ team }) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-5 hover:shadow-md transition">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-lg font-semibold text-gray-900">{team.name}</h3>
        <span className="text-xs text-gray-500">
          {team.members.length}/{team.maxSize} members
        </span>
      </div>

      <p className="text-sm text-gray-600 line-clamp-2 mb-3">
        {team.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-3">
        {team.requiredSkills?.map((skill) => (
          <span
            key={skill}
            className="bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded-full"
          >
            {skill}
          </span>
        ))}
      </div>

      <div className="flex justify-between items-center">
        <span className="text-xs text-gray-400">
          Led by {team.leader?.name}
        </span>
        <Link
          to={`/teams/${team._id}`}
          className="text-blue-600 text-sm font-medium"
        >
          View team →
        </Link>
      </div>
    </div>
  );
}

export default TeamCard;
