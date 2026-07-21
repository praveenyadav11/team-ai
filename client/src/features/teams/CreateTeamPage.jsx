import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { teamSchema } from "../../schemas/teamSchema";
import { createTeam } from "./teamApi";
import GlassCard from "../../components/GlassCard";
import GradientButton from "../../components/GradientButton";

const inputClass =
  "w-full bg-white/70 border border-gray-200 rounded-xl px-4 py-2.5 mt-1 text-sm focus:outline-none focus:ring-2 focus:ring-[#6366F1]/40 focus:border-transparent";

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
    <div className="max-w-xl mx-auto">
      <GlassCard hover={false}>
        <h1 className="text-xl font-bold text-gray-900 mb-6">Create a team</h1>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="text-xs font-medium text-gray-600">
              Team name
            </label>
            <input {...register("name")} className={inputClass} />
            {errors.name && (
              <p className="text-rose-500 text-xs mt-1">
                {errors.name.message}
              </p>
            )}
          </div>

          <div>
            <label className="text-xs font-medium text-gray-600">
              Description
            </label>
            <textarea
              {...register("description")}
              rows={3}
              placeholder="What are you building?"
              className={inputClass}
            />
          </div>

          <div>
            <label className="text-xs font-medium text-gray-600">
              Skills needed (comma-separated)
            </label>
            <input {...register("requiredSkills")} className={inputClass} />
          </div>

          <div>
            <label className="text-xs font-medium text-gray-600">
              Max team size
            </label>
            <input
              type="number"
              {...register("maxSize")}
              placeholder="e.g. 4"
              className={inputClass}
            />
            {errors.maxSize && (
              <p className="text-rose-500 text-xs mt-1">
                {errors.maxSize.message}
              </p>
            )}
          </div>

          {mutation.isError && (
            <p className="text-rose-500 text-xs bg-rose-50 rounded-lg px-3 py-2">
              {mutation.error.response?.data?.message ||
                "Failed to create team"}
            </p>
          )}

          <GradientButton
            type="submit"
            disabled={mutation.isPending}
            className="w-full"
          >
            {mutation.isPending ? "Creating..." : "Create team"}
          </GradientButton>
        </form>
      </GlassCard>
    </div>
  );
}

export default CreateTeamPage;
