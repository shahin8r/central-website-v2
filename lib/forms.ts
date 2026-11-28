import { z } from "zod";
export const enquirySchema = z
  .object({
    kind: z.enum([
      "contact",
      "valuation",
      "sell",
      "underhand",
      "interest",
      "viewing",
    ]),
    name: z.string().trim().max(100).optional(),
    firstName: z.string().trim().max(80).optional(),
    lastName: z.string().trim().max(80).optional(),
    email: z.string().trim().email().max(150),
    phone: z.string().trim().min(5).max(35),
    message: z.string().trim().max(4000).default(""),
    address: z.string().trim().max(200).default(""),
    zip: z.string().trim().max(15).default(""),
    estateId: z.string().max(150).optional(),
    viewingId: z.string().max(150).optional(),
    timeSlotId: z.string().max(150).optional(),
    reminderTime: z
      .union([z.literal(0), z.literal(30), z.literal(60), z.literal(120), z.literal(180), z.literal(240)])
      .default(0),
    token: z.string().min(1).max(4096),
  })
  .superRefine((data, ctx) => {
    if (["interest", "viewing"].includes(data.kind)) {
      if (!data.firstName || !data.lastName || !data.estateId)
        ctx.addIssue({ code: "custom", message: "Namn och bostad krävs." });
    } else if (!data.name)
      ctx.addIssue({ code: "custom", message: "Namn krävs." });
    if (["contact", "underhand"].includes(data.kind) && !data.message)
      ctx.addIssue({ code: "custom", message: "Meddelande krävs." });
    if (data.kind === "viewing" && (!data.viewingId || !data.timeSlotId))
      ctx.addIssue({ code: "custom", message: "Välj en visningstid." });
  });
