import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { eventSchema } from "../../schemas/eventSchema";
import { createEvent } from "./eventApi";
import GlassCard from "../../components/GlassCard";
import GradientButton from "../../components/GradientButton";

const inputClass =
  "w-full bg-white/70 border border-gray-200 rounded-xl px-4 py-2.5 mt-1 text-sm focus:outline-none focus:ring-2 focus:ring-[#6366F1]/40 focus:border-transparent";

function CreateEventPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(eventSchema) });

  const mutation = useMutation({
    mutationFn: createEvent,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["events"] });
      navigate("/events");
    },
  });

  const onSubmit = (formData) => {
    const payload = {
      ...formData,
      tags: formData.tags
        ? formData.tags
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean)
        : [],
    };
    mutation.mutate(payload);
  };

  return (
    <div className="max-w-xl mx-auto">
      <GlassCard hover={false}>
        <h1 className="text-xl font-bold text-gray-900 mb-6">
          Post an opportunity
        </h1>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="text-xs font-medium text-gray-600">
              Event title
            </label>
            <input
              {...register("title")}
              placeholder="e.g. Smart India Hackathon"
              className={inputClass}
            />
            {errors.title && (
              <p className="text-rose-500 text-xs mt-1">
                {errors.title.message}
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
              className={inputClass}
            />
            {errors.description && (
              <p className="text-rose-500 text-xs mt-1">
                {errors.description.message}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-gray-600">
                Category
              </label>
              <select {...register("category")} className={inputClass}>
                <option value="">Select</option>
                <option value="Hackathon">Hackathon</option>
                <option value="Coding Contest">Coding Contest</option>
                <option value="Workshop">Workshop</option>
                <option value="Webinar">Webinar</option>
                <option value="Other">Other</option>
              </select>
              {errors.category && (
                <p className="text-rose-500 text-xs mt-1">
                  {errors.category.message}
                </p>
              )}
            </div>
            <div>
              <label className="text-xs font-medium text-gray-600">Mode</label>
              <select {...register("mode")} className={inputClass}>
                <option value="">Select</option>
                <option value="Online">Online</option>
                <option value="Offline">Offline</option>
              </select>
              {errors.mode && (
                <p className="text-rose-500 text-xs mt-1">
                  {errors.mode.message}
                </p>
              )}
            </div>
          </div>

          <div>
            <label className="text-xs font-medium text-gray-600">
              Location (if offline)
            </label>
            <input {...register("location")} className={inputClass} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-gray-600">
                Event date
              </label>
              <input
                type="date"
                {...register("eventDate")}
                className={inputClass}
              />
              {errors.eventDate && (
                <p className="text-rose-500 text-xs mt-1">
                  {errors.eventDate.message}
                </p>
              )}
            </div>
            <div>
              <label className="text-xs font-medium text-gray-600">
                Registration deadline
              </label>
              <input
                type="date"
                {...register("registrationDeadline")}
                className={inputClass}
              />
              {errors.registrationDeadline && (
                <p className="text-rose-500 text-xs mt-1">
                  {errors.registrationDeadline.message}
                </p>
              )}
            </div>
          </div>

          <div>
            <label className="text-xs font-medium text-gray-600">
              Apply link
            </label>
            <input
              {...register("applyLink")}
              placeholder="https://..."
              className={inputClass}
            />
            {errors.applyLink && (
              <p className="text-rose-500 text-xs mt-1">
                {errors.applyLink.message}
              </p>
            )}
          </div>

          <div>
            <label className="text-xs font-medium text-gray-600">
              Skills/tags (comma-separated)
            </label>
            <input
              {...register("tags")}
              placeholder="React, Python, ML"
              className={inputClass}
            />
          </div>

          {mutation.isError && (
            <p className="text-rose-500 text-xs bg-rose-50 rounded-lg px-3 py-2">
              {mutation.error.response?.data?.message || "Failed to post event"}
            </p>
          )}

          <GradientButton
            type="submit"
            disabled={mutation.isPending}
            className="w-full"
          >
            {mutation.isPending ? "Posting..." : "Post opportunity"}
          </GradientButton>
        </form>
      </GlassCard>
    </div>
  );
}

export default CreateEventPage;
