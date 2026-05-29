import { z } from "zod";

export const userNameValidation = z.string().min(2, "minimum length should be 2").max(16, "max length is 16").regex(/^[a-zA-Z0-9_]+$/, "Username should not contain any special character")

export const signUpSchema = z.object({
      username: userNameValidation,
      email: z.email({ message: "invalid email address" }),
      password: z.string().min(6, "password length should not lesser then 6 character").max(16, { message: "maximum value is 16 character" })
      
}) 