import { useParams, useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuthContext } from "../../context/AuthContext";
import {
  getTeamById,
  requestToJoin,
  approveRequest,
  rejectRequest,
  removeMember,
  leaveTeam,
  deleteTeam,
  getTeamCompatibility,
} from "./teamApi";
import GlassCard from "../../components/GlassCard";
import GradientButton from "../../components/GradientButton";

function TeamDetailPage() {
  const { id } = useParams();
  const { user } = useAuthContext();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { data: team, isLoading } = useQuery({
    queryKey: ["team", id],
    queryFn: () => getTeamById(id),
  });

  const invalidate = () =>
    queryClient.invalidateQueries({ queryKey: ["team", id] });

  const joinMutation = useMutation({
    mutationFn: () => requestToJoin(id),
    onSuccess: invalidate,
  });
  const approveMutation = useMutation({
    mutationFn: approveRequest,
    onSuccess: invalidate,
  });
  const rejectMutation = useMutation({
    mutationFn: rejectRequest,
    onSuccess: invalidate,
  });
  const removeMutation = useMutation({
    mutationFn: removeMember,
    onSuccess: invalidate,
  });
  const leaveMutation = useMutation({
    mutationFn: () => leaveTeam(id),
    onSuccess: () => navigate("/teams"),
  });
  const deleteMutation = useMutation({
    mutationFn: () => deleteTeam(id),
    onSuccess: () => navigate("/teams"),
  });

  const isLeader = team && team.leader._id === user._id;

  const { data: compatibility } = useQuery({
    queryKey: ["compatibility", id],
    queryFn: () => getTeamCompatibility(id),
    enabled: !!team && !isLeader,
  });

  if (isLoading) return <p className="text-gray-400 text-sm">Loading...</p>;
  if (!team) return <p className="text-gray-400 text-sm">Team not found</p>;

  const isMember = team.members.some((m) => m.user._id === user._id);
  const myRequest = team.joinRequests.find((r) => r.user._id === user._id);
  const pendingRequests = team.joinRequests.filter(
    (r) => r.status === "pending",
  );
  const isFull = team.members.length >= team.maxSize;

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <GlassCard hover={false} className="space-y-5">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-xl font-bold text-gray-900">{team.name}</h1>
            <p className="text-sm text-gray-500 mt-1">{team.description}</p>
          </div>
          <span className="text-sm font-semibold text-[#6366F1] whitespace-nowrap ml-4">
            {team.members.length}/{team.maxSize}
          </span>
        </div>

        {compatibility && !isLeader && (
          <div className="flex items-center gap-3 bg-emerald-50 rounded-2xl p-3 border border-emerald-100">
            <span className="text-lg font-bold text-emerald-600">
              {Math.round(compatibility.score * 100)}%
            </span>
            <p className="text-sm font-medium text-emerald-800">
              Skill match with this team
            </p>
          </div>
        )}

        {team.requiredSkills?.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {team.requiredSkills.map((skill) => (
              <span
                key={skill}
                className="bg-gradient-to-r from-[#6366F1]/10 to-[#8B5CF6]/10 text-[#6366F1] text-xs font-medium px-3 py-1.5 rounded-full"
              >
                {skill}
              </span>
            ))}
          </div>
        )}

        <div>
          <h2 className="font-semibold text-gray-900 mb-2 text-sm">Members</h2>
          <ul className="space-y-2">
            {team.members.map((m) => (
              <li
                key={m.user._id}
                className="flex justify-between items-center text-sm bg-white/60 rounded-xl px-3 py-2 border border-gray-100"
              >
                <span>
                  {m.user.name} {m.user._id === team.leader._id && "👑"}
                </span>
                {isLeader && m.user._id !== team.leader._id && (
                  <button
                    onClick={() =>
                      removeMutation.mutate({ teamId: id, userId: m.user._id })
                    }
                    className="text-rose-500 text-xs font-medium"
                  >
                    Remove
                  </button>
                )}
              </li>
            ))}
          </ul>
        </div>

        {isLeader && pendingRequests.length > 0 && (
          <div>
            <h2 className="font-semibold text-gray-900 mb-2 text-sm">
              Join Requests
            </h2>
            <ul className="space-y-2">
              {pendingRequests.map((r) => (
                <li
                  key={r.user._id}
                  className="flex justify-between items-center text-sm bg-white/60 rounded-xl px-3 py-2 border border-gray-100"
                >
                  <span>{r.user.name}</span>
                  <div className="flex gap-3">
                    <button
                      onClick={() =>
                        approveMutation.mutate({
                          teamId: id,
                          userId: r.user._id,
                        })
                      }
                      className="text-emerald-600 text-xs font-semibold"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() =>
                        rejectMutation.mutate({
                          teamId: id,
                          userId: r.user._id,
                        })
                      }
                      className="text-rose-500 text-xs font-semibold"
                    >
                      Reject
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="pt-4 border-t border-gray-100">
          {isLeader ? (
            <button
              onClick={() => deleteMutation.mutate()}
              className="text-rose-500 text-sm font-semibold"
            >
              Delete team
            </button>
          ) : isMember ? (
            <button
              onClick={() => leaveMutation.mutate()}
              className="text-rose-500 text-sm font-semibold"
            >
              Leave team
            </button>
          ) : myRequest?.status === "pending" ? (
            <p className="text-sm text-gray-400">
              Join request pending approval
            </p>
          ) : isFull ? (
            <p className="text-sm text-gray-400">Team is full</p>
          ) : (
            <GradientButton onClick={() => joinMutation.mutate()}>
              Request to join
            </GradientButton>
          )}
        </div>
      </GlassCard>
    </div>
  );
}

export default TeamDetailPage;
