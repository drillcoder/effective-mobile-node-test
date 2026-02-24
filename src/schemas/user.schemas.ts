import { z } from "zod";

export const registerSchema = z.object({
  fullName: z.string().min(3).max(255),
  birthDate: z.string().date(),
  email: z.string().email(),
  password: z.string().min(6).max(100),
  role: z.enum(["admin", "user"]).optional().default("user")
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1)
});
