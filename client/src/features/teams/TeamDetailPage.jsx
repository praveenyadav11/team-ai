import { useParams } from "react-router-dom";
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
} from "./teamApi";
import { useNavigate } from "react-router-dom";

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

  if (isLoading) return <div className="p-8 text-center">Loading...</div>;
  if (!team) return <div className="p-8 text-center">Team not found</div>;

  const isLeader = team.leader._id === user._id;
  const isMember = team.members.some((m) => m.user._id === user._id);
  const myRequest = team.joinRequests.find((r) => r.user._id === user._id);
  const pendingRequests = team.joinRequests.filter(
    (r) => r.status === "pending",
  );
  const isFull = team.members.length >= team.maxSize;

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-sm p-8 space-y-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{team.name}</h1>
            <p className="text-gray-600 mt-1">{team.description}</p>
          </div>
          <span className="text-sm text-gray-500">
            {team.members.length}/{team.maxSize}
          </span>
        </div>

        {team.requiredSkills?.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {team.requiredSkills.map((skill) => (
              <span
                key={skill}
                className="bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded-full"
              >
                {skill}
              </span>
            ))}
          </div>
        )}

        <div>
          <h2 className="font-semibold text-gray-900 mb-2">Members</h2>
          <ul className="space-y-2">
            {team.members.map((m) => (
              <li
                key={m.user._id}
                className="flex justify-between items-center text-sm"
              >
                <span>
                  {m.user.name} {m.user._id === team.leader._id && "👑"}
                </span>
                {isLeader && m.user._id !== team.leader._id && (
                  <button
                    onClick={() =>
                      removeMutation.mutate({ teamId: id, userId: m.user._id })
                    }
                    className="text-red-500 text-xs"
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
            <h2 className="font-semibold text-gray-900 mb-2">Join Requests</h2>
            <ul className="space-y-2">
              {pendingRequests.map((r) => (
                <li
                  key={r.user._id}
                  className="flex justify-between items-center text-sm"
                >
                  <span>{r.user.name}</span>
                  <div className="flex gap-2">
                    <button
                      onClick={() =>
                        approveMutation.mutate({
                          teamId: id,
                          userId: r.user._id,
                        })
                      }
                      className="text-green-600 text-xs font-medium"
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
                      className="text-red-500 text-xs font-medium"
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
              className="text-red-500 text-sm font-medium"
            >
              Delete team
            </button>
          ) : isMember ? (
            <button
              onClick={() => leaveMutation.mutate()}
              className="text-red-500 text-sm font-medium"
            >
              Leave team
            </button>
          ) : myRequest?.status === "pending" ? (
            <p className="text-sm text-gray-500">
              Join request pending approval
            </p>
          ) : isFull ? (
            <p className="text-sm text-gray-500">Team is full</p>
          ) : (
            <button
              onClick={() => joinMutation.mutate()}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700"
            >
              Request to join
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default TeamDetailPage;
