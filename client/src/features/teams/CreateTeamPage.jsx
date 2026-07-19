import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { teamSchema } from "../../schemas/teamSchema";
import { createTeam } from "./teamApi";

function CreateTeamPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(teamSchema) });

  const mutation = useMutation({
    mutationFn: createTeam,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["teams"] });
      navigate(`/teams/${data._id}`);
    },
  });

  const onSubmit = (formData) => {
    const payload = {
      ...formData,
      requiredSkills: formData.requiredSkills
        ? formData.requiredSkills
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean)
        : [],
    };
    mutation.mutate(payload);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-8 rounded-xl shadow-sm w-full max-w-md mx-auto space-y-4"
      >
        <h1 className="text-2xl font-bold text-gray-900">Create a team</h1>

        <div>
          <input
            {...register("name")}
            placeholder="Team name"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
          )}
        </div>

        <div>
          <textarea
            {...register("description")}
            placeholder="What are you building? What event is this for?"
            rows={3}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <input
            {...register("requiredSkills")}
            placeholder="Skills needed (comma-separated)"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="text-sm text-gray-600">Max team size</label>
          <input
            type="number"
            {...register("maxSize")}
            placeholder="e.g. 4"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.maxSize && (
            <p className="text-red-500 text-sm mt-1">
              {errors.maxSize.message}
            </p>
          )}
        </div>

        {mutation.isError && (
          <p className="text-red-500 text-sm">
            {mutation.error.response?.data?.message || "Failed to create team"}
          </p>
        )}

        <button
          type="submit"
          disabled={mutation.isPending}
          className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition disabled:opacity-50"
        >
          {mutation.isPending ? "Creating..." : "Create team"}
        </button>
      </form>
    </div>
  );
}

export default CreateTeamPage;
