import { z } from "zod"

export const livestockSchema = z.object({
  id: z.number(),
  farmerID: z.string(),
  species: z.string(),
  breed: z.string(),
  quantity: z.number(),
  acquisitionDate: z.date(),
  healthStatus: z.string(),
  vaccinationStatus: z.string().optional(),
  currentValue: z.number().optional(),
  status: z.string().default("active"),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
})

export type Livestock = z.infer<typeof livestockSchema>