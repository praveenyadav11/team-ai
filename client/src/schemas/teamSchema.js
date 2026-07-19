import {
  z
} from "zod";

export const teamSchema = z.object({
  name: z.string().min(2, "Team name is required"),
  description: z.string().optional(),
  requiredSkills: z.string().optional(),
  maxSize: z.coerce
    .number()
    .min(2, "Minimum team size is 2")
    .max(10, "Maximum team size is 10"),
});