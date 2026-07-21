import { useQuery } from "@tanstack/react-query";
import { getTeams } from "./teamApi";
import TeamCard from "./TeamCard";
import GradientButton from "../../components/GradientButton";

function TeamsListPage() {
  const {
    data: teams,
    isLoading,
    isError,
  } = useQuery({ queryKey: ["teams"], queryFn: getTeams });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
            Find a Team
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Join teammates for your next event
          </p>
        </div>
        <GradientButton to="/teams/new">+ Create team</GradientButton>
      </div>

      {isLoading && <p className="text-gray-400 text-sm">Loading teams...</p>}
      {isError && (
        <p className="text-rose-500 text-sm">Failed to load teams.</p>
      )}
      {teams?.length === 0 && (
        <div className="glass rounded-[24px] p-10 text-center">
          <p className="text-gray-400 text-sm">No teams yet. Create one!</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {teams?.map((team) => (
          <TeamCard key={team._id} team={team} />
        ))}
      </div>
    </div>
  );
}

export default TeamsListPage;
