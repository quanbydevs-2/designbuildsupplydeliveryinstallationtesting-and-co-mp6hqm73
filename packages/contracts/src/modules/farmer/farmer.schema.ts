import { z } from "zod"

export const farmerSchema = z.object({
  id: z.number(),
  firstName: z.string(),
  lastName: z.string(),
  middleName: z.string().optional(),
  contactNumber: z.string(),
  emailAddress: z.string().optional(),
  barangay: z.string(),
  farmArea: z.number(),
  farmingExperience: z.number().optional(),
  registrationDate: z.date(),
  status: z.string().default("active"),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
})

export type Farmer = z.infer<typeof farmerSchema>