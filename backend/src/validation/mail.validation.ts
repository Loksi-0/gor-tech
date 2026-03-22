import z from 'zod'

export const VerificationCodeSchema = z.object({
  email: z.email('Неверный формат почты')
})
export type VerificationCode = z.infer<typeof VerificationCodeSchema>
