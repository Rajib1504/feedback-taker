import { z } from "zod";

export const messageSchema = z.object({
      content: z.string().min(10, "minimum length should be 10").max(300, "maximum length should be 300")
})