import { emailSchema } from './zod-types/emailSchema'
import z from 'zod'

export const VerificationCodeSchema = z.object({
  email: emailSchema
})
export type VerificationCode = z.infer<typeof VerificationCodeSchema>
