import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { eventSchema } from "../../schemas/eventSchema";
import { createEvent } from "./eventApi";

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
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-8 rounded-xl shadow-sm w-full max-w-lg mx-auto space-y-4"
      >
        <h1 className="text-2xl font-bold text-gray-900">
          Post an opportunity
        </h1>

        <div>
          <input
            {...register("title")}
            placeholder="Event title"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.title && (
            <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>
          )}
        </div>

        <div>
          <textarea
            {...register("description")}
            placeholder="Description"
            rows={3}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.description && (
            <p className="text-red-500 text-sm mt-1">
              {errors.description.message}
            </p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <select
              {...register("category")}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Category</option>
              <option value="Hackathon">Hackathon</option>
              <option value="Coding Contest">Coding Contest</option>
              <option value="Workshop">Workshop</option>
              <option value="Webinar">Webinar</option>
              <option value="Other">Other</option>
            </select>
            {errors.category && (
              <p className="text-red-500 text-sm mt-1">
                {errors.category.message}
              </p>
            )}
          </div>

          <div>
            <select
              {...register("mode")}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Mode</option>
              <option value="Online">Online</option>
              <option value="Offline">Offline</option>
            </select>
            {errors.mode && (
              <p className="text-red-500 text-sm mt-1">{errors.mode.message}</p>
            )}
          </div>
        </div>

        <input
          {...register("location")}
          placeholder="Location (if offline)"
          className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-sm text-gray-600">Event date</label>
            <input
              type="date"
              {...register("eventDate")}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.eventDate && (
              <p className="text-red-500 text-sm mt-1">
                {errors.eventDate.message}
              </p>
            )}
          </div>
          <div>
            <label className="text-sm text-gray-600">
              Registration deadline
            </label>
            <input
              type="date"
              {...register("registrationDeadline")}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.registrationDeadline && (
              <p className="text-red-500 text-sm mt-1">
                {errors.registrationDeadline.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <input
            {...register("applyLink")}
            placeholder="Apply link (URL)"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.applyLink && (
            <p className="text-red-500 text-sm mt-1">
              {errors.applyLink.message}
            </p>
          )}
        </div>

        <input
          {...register("tags")}
          placeholder="Relevant skills/tags (comma-separated)"
          className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {mutation.isError && (
          <p className="text-red-500 text-sm">
            {mutation.error.response?.data?.message || "Failed to post event"}
          </p>
        )}

        <button
          type="submit"
          disabled={mutation.isPending}
          className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition disabled:opacity-50"
        >
          {mutation.isPending ? "Posting..." : "Post opportunity"}
        </button>
      </form>
    </div>
  );
}

export default CreateEventPage;
