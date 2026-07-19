import {
  z
} from "zod";

export const eventSchema = z.object({
  title: z.string().min(3, "Title is required"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  category: z.enum(["Hackathon", "Coding Contest", "Workshop", "Webinar", "Other"], {
    errorMap: () => ({
      message: "Please select a category"
    }),
  }),
  mode: z.enum(["Online", "Offline"], {
    errorMap: () => ({
      message: "Please select a mode"
    }),
  }),
  location: z.string().optional(),
  eventDate: z.string().min(1, "Event date is required"),
  registrationDeadline: z.string().min(1, "Registration deadline is required"),
  applyLink: z.string().url("Must be a valid URL"),
  tags: z.string().optional(),
});