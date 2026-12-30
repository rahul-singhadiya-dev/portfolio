import { z } from "zod";
import { LIMITS } from "@/constants/limits";

export const signInSchema = z
  .object({
    email: z.string().trim().toLowerCase().email().max(LIMITS.emailMaxLength),
    password: z.string().min(1, "Enter your password.").max(128),
  })
  .strict();

export type SignInInput = z.infer<typeof signInSchema>;
