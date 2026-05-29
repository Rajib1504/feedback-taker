import { z } from "zod";

export const signInSchema = z.object({
      email: z.email({ message: "email is required" }),
      password: z.string({ message: "password is required" })
})