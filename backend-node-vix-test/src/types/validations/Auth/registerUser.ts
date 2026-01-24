import { z } from "zod";

const passwordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/;

export const registerUserSchema = z.object({
  username: z.string().min(1, "Username is required"),
  email: z.string().email("Invalid email"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters long")
    .max(128, "Password must not exceed 128 characters")
    .regex(
      passwordRegex,
      "Password must contain at least: 1 lowercase letter, 1 uppercase letter, 1 number, and 1 special character (@$!%*?&)",
    )
    .refine(
      (password) => !password.includes(" "),
      "Password cannot contain spaces",
    )
    .refine(
      (password) => !/(.)\1{2,}/.test(password),
      "Password cannot have more than 2 consecutive identical characters",
    ),
});

export type TRegisterUser = z.infer<typeof registerUserSchema>;
