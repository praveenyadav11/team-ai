import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { getTeams } from "./teamApi";
import TeamCard from "./TeamCard";

function TeamsListPage() {
  const { data: teams, isLoading, isError } = useQuery({
    queryKey: ["teams"],
    queryFn: getTeams,
  });

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Find a Team</h1>
          <Link
            to="/teams/new"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700"
          >
            + Create team
          </Link>
        </div>

        {isLoading && <p className="text-gray-500">Loading teams...</p>}
        {isError && <p className="text-red-500">Failed to load teams.</p>}
        {teams?.length === 0 && <p className="text-gray-500">No teams yet. Create one!</p>}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {teams?.map((team) => (
            <TeamCard key={team._id} team={team} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default TeamsListPage;