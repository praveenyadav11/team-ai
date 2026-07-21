import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { getMyTeams } from "../teams/teamApi";

function MyTeamsSection() {
  const { data: teams, isLoading } = useQuery({
    queryKey: ["myTeams"],
    queryFn: getMyTeams,
  });

  return (
    <div>
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-lg font-semibold text-gray-900">My Teams</h2>
        <Link to="/teams" className="text-blue-600 text-sm font-medium">
          Browse all →
        </Link>
      </div>

      {isLoading && <p className="text-gray-500 text-sm">Loading...</p>}
      {teams?.length === 0 && (
        <p className="text-gray-500 text-sm">
          You haven't joined or created a team yet.
        </p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {teams?.map((team) => (
          <Link
            key={team._id}
            to={`/teams/${team._id}`}
            className="bg-white rounded-xl shadow-sm p-4 hover:shadow-md transition"
          >
            <div className="flex justify-between items-center">
              <h3 className="font-medium text-gray-900">{team.name}</h3>
              <span className="text-xs text-gray-500">
                {team.members.length}/{team.maxSize}
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Led by {team.leader.name}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default MyTeamsSection;
