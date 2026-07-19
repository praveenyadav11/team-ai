import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { profileSchema } from "../../schemas/profileSchema";
import { createProfile, getMyProfile, updateProfile } from "./profileApi";

function ProfileFormPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  // Check if profile already exists (edit mode) or not (create mode)
  const { data: existingProfile, isLoading } = useQuery({
    queryKey: ["myProfile"],
    queryFn: getMyProfile,
    retry: false,
  });

  const {
    register,
    handleSubmit,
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

  if (isLoading) return <div className="p-8 text-center">Loading...</div>;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-10">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-8 rounded-xl shadow-sm w-full max-w-md space-y-4"
      >
        <h1 className="text-2xl font-bold text-gray-900">
          {existingProfile ? "Edit your profile" : "Complete your profile"}
        </h1>

        <div>
          <label className="text-sm font-medium text-gray-700">Bio</label>
          <textarea
            {...register("bio")}
            placeholder="Tell us about yourself"
            rows={3}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.bio && (
            <p className="text-red-500 text-sm mt-1">{errors.bio.message}</p>
          )}
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700">College</label>
          <input
            {...register("college")}
            placeholder="Your college name"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.college && (
            <p className="text-red-500 text-sm mt-1">
              {errors.college.message}
            </p>
          )}
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700">Year</label>
          <select
            {...register("year")}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select year</option>
            <option value="1st Year">1st Year</option>
            <option value="2nd Year">2nd Year</option>
            <option value="3rd Year">3rd Year</option>
            <option value="4th Year">4th Year</option>
            <option value="Graduated">Graduated</option>
          </select>
          {errors.year && (
            <p className="text-red-500 text-sm mt-1">{errors.year.message}</p>
          )}
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700">
            Skills (comma-separated)
          </label>
          <input
            {...register("skills")}
            placeholder="React, Node.js, MongoDB"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700">
            GitHub URL
          </label>
          <input
            {...register("github")}
            placeholder="https://github.com/yourusername"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.github && (
            <p className="text-red-500 text-sm mt-1">{errors.github.message}</p>
          )}
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700">
            LinkedIn URL
          </label>
          <input
            {...register("linkedin")}
            placeholder="https://linkedin.com/in/yourusername"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.linkedin && (
            <p className="text-red-500 text-sm mt-1">
              {errors.linkedin.message}
            </p>
          )}
        </div>

        {mutation.isError && (
          <p className="text-red-500 text-sm">
            {mutation.error.response?.data?.message || "Something went wrong"}
          </p>
        )}

        <button
          type="submit"
          disabled={mutation.isPending}
          className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition disabled:opacity-50"
        >
          {mutation.isPending ? "Saving..." : "Save profile"}
        </button>
      </form>
    </div>
  );
}

export default ProfileFormPage;
