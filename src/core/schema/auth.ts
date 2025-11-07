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
    name: z.string().trim().min(3, "Name must be at least 3 characters"), // then check length,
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
    path: ["confirmPassword"], // <-- attaches error specifically to confirmPassword
  });

export type Signup = Omit<z.infer<typeof signupSchema>, "confirmPassword">;
export type SignupFormData = z.infer<typeof signupSchema>;
 

