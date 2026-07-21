import {
  z
} from "zod";

export const profileSchema = z.object({
  bio: z.string().max(600, "Bio must be under 600 characters").optional(),
  college: z.string().min(2, "College name is required"),
  year: z.enum(["1st Year", "2nd Year", "3rd Year", "4th Year", "Graduated"], {
    errorMap: () => ({
      message: "Please select your year"
    }),
  }),
  skills: z.string().optional(), // comma-separated input in the UI, converted to array before submit
  github: z.string().url("Must be a valid URL").or(z.literal("")).optional(),
  linkedin: z.string().url("Must be a valid URL").or(z.literal("")).optional(),
});