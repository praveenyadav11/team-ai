import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { profileSchema } from "../../schemas/profileSchema";
import { createProfile, getMyProfile, updateProfile } from "./profileApi";
import GlassCard from "../../components/GlassCard";
import GradientButton from "../../components/GradientButton";
import { useWatch } from "react-hook-form";

const inputClass =
  "w-full bg-white/70 border border-gray-200 rounded-xl px-4 py-2.5 mt-1 text-sm focus:outline-none focus:ring-2 focus:ring-[#6366F1]/40 focus:border-transparent";

function ProfileFormPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: existingProfile, isLoading } = useQuery({
    queryKey: ["myProfile"],
    queryFn: getMyProfile,
    retry: false,
  });

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(profileSchema),
    values: existingProfile
      ? {
          bio: existingProfile.bio,
          college: existingProfile.college,
          year: existingProfile.year,
          skills: existingProfile.skills?.join(", "),
          github: existingProfile.github,
          linkedin: existingProfile.linkedin,
        }
      : undefined,
  });
  const bioValue = useWatch({ control, name: "bio" }) || "";
  const mutation = useMutation({
    mutationFn: existingProfile ? updateProfile : createProfile,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myProfile"] });
      navigate("/dashboard");
    },
  });

  const onSubmit = (formData) => {
    const payload = {
      ...formData,
      skills: formData.skills
        ? formData.skills
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean)
        : [],
    };
    mutation.mutate(payload);
  };

  if (isLoading) return <p className="text-gray-400 text-sm">Loading...</p>;

  return (
    <div className="max-w-xl mx-auto">
      <GlassCard hover={false}>
        <h1 className="text-xl font-bold text-gray-900 mb-6">
          {existingProfile ? "Edit your profile" : "Complete your profile"}
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="text-xs font-medium text-gray-600">Bio</label>
            <textarea
              {...register("bio")}
              placeholder="Tell us about yourself"
              rows={3}
              className={inputClass}
            />
            {errors.bio && (
              <p className="text-rose-500 text-xs mt-1">{errors.bio.message}</p>
            )}
          </div>

          <div>
            <label className="text-xs font-medium text-gray-600">College</label>
            <input
              {...register("college")}
              placeholder="Your college name"
              className={inputClass}
            />
            {errors.college && (
              <p className="text-rose-500 text-xs mt-1">
                {errors.college.message}
              </p>
            )}
          </div>

          <div>
            <label className="text-xs font-medium text-gray-600">Year</label>
            <select {...register("year")} className={inputClass}>
              <option value="">Select year</option>
              <option value="1st Year">1st Year</option>
              <option value="2nd Year">2nd Year</option>
              <option value="3rd Year">3rd Year</option>
              <option value="4th Year">4th Year</option>
              <option value="Graduated">Graduated</option>
            </select>
            {errors.year && (
              <p className="text-rose-500 text-xs mt-1">
                {errors.year.message}
              </p>
            )}
          </div>

          <div>
            <label className="text-xs font-medium text-gray-600">
              Skills (comma-separated)
            </label>
            <input
              {...register("skills")}
              placeholder="React, Node.js, MongoDB"
              className={inputClass}
            />
          </div>

          <div>
            <label className="text-xs font-medium text-gray-600">
              GitHub URL
            </label>
            <input
              {...register("github")}
              placeholder="https://github.com/yourusername"
              className={inputClass}
            />
            {errors.github && (
              <p className="text-rose-500 text-xs mt-1">
                {errors.github.message}
              </p>
            )}
          </div>

          <div>
            <label className="text-xs font-medium text-gray-600">
              LinkedIn URL
            </label>
            <input
              {...register("linkedin")}
              placeholder="https://linkedin.com/in/yourusername"
              className={inputClass}
            />
            {errors.linkedin && (
              <p className="text-rose-500 text-xs mt-1">
                {errors.linkedin.message}
              </p>
            )}
          </div>

          {mutation.isError && (
            <p className="text-rose-500 text-xs bg-rose-50 rounded-lg px-3 py-2">
              {mutation.error.response?.data?.message || "Something went wrong"}
            </p>
          )}

          <GradientButton
            type="submit"
            disabled={mutation.isPending}
            className="w-full"
          >
            {mutation.isPending ? "Saving..." : "Save profile"}
          </GradientButton>
        </form>
      </GlassCard>
    </div>
  );
}

export default ProfileFormPage;
