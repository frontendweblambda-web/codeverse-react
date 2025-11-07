import { regex } from "@/utils/regex";
import z from "zod";

export const loginSchema = z.object({
  email: z.email({ error: "Invalid email" }).trim().lowercase(),
  password: z
    .string()
    .min(8)
    .max(50)
    .regex(
      regex.password,
      "Password must include uppercase, lowercase, number, and special character."
    ),
});

export type LoginFormData = z.infer<typeof loginSchema>;

export const signupSchema = z
  .object({
    name: z
      .string({ error: "Name is required" })
      .min(3, "Name is too short min chart 3 allowed.")
      .max(50, "Name is too big only 50 char allowed.")
      .trim(),
    email: z.email({ error: "Please enter a valid email." }).trim(),
    password: z
      .string()
      .min(8)
      .max(100)
      .refine((val) => regex.password.test(val), {
        message:
          "Password must include uppercase, lowercase, number, and special character.",
      })
      .trim(),
    mobile: z
      .string()
      .min(10, "Invalid mobile min 10 digit")
      .optional()
      .transform((val) => (val === "" ? undefined : val)) // treat empty string as undefined
      .refine(
        (val) => {
          if (!val) return true; // ✅ skip validation if not provided
          return regex.mobile.test(val);
        },
        { message: "Please enter a valid 10-digit Indian mobile number." }
      ),
    role: z.string().optional(),
    confirmPassword: z
      .string()
      .min(8)
      .max(100)
      .refine((val) => regex.password.test(val), {
        message:
          "Password must include uppercase, lowercase, number, and special character.",
      })
      .trim(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"], // shows the error under confirmPassword field
  });

export type SignupFormData = z.infer<typeof signupSchema>;
