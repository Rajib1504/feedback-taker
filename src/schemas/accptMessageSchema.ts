import z from "zod";


export const verifySchema = z.object({
      accptMessages: z.boolean()
});
