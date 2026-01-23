import { z } from "zod";

const passwordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/;

export const userCreatedSchema = z.object({
  username: z.string().min(1, "Username is required"),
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
  email: z.string().email("Invalid email"),
  profileImgUrl: z.string().nullable().optional(),
  role: z.enum(["admin", "member", "manager"]).optional(),
  idBrandMaster: z.number().optional(),
  isActive: z.boolean().optional().default(false),
});

export type TUserCreated = z.infer<typeof userCreatedSchema>;
