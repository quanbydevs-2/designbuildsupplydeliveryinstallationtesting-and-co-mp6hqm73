import { z } from "zod"

export const applicationSchema = z.object({
  id: z.number(),
  farmerID: z.string(),
  programID: z.string(),
  applicationDate: z.date(),
  requestedAmount: z.number().optional(),
  status: z.string(),
  reviewDate: z.date().optional(),
  approvedAmount: z.number().optional(),
  remarks: z.string().optional(),
  status: z.string().default("active"),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
})

export type Application = z.infer<typeof applicationSchema>