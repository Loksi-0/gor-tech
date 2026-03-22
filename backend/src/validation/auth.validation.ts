import * as z from 'zod'
import { codeSchema } from '../lib/zod-types/codeSchema.js'

export const RegistrationSchema = z
  .object({
    type: z.literal(
      ['individual', 'legal'],
      'Неверный тип аккаунта. Доступные: individual | legal'
    ),
    name: z.string('Имя не указано'),
    email: z.email('Неверный формат почты'),
    phone: z.string('Телефон не указан'),
    password: z.string('Пароль не указан').min(6, 'Длина пароля от 6 символов'),
    inn: z.string().optional(),
    code: codeSchema
  })
  .superRefine((data, ctx) => {
    if (data.type === 'legal' && !data.inn) {
      ctx.addIssue({
        code: 'custom',
        message: 'ИНН обязателен для юр. лиц',
        path: ['inn']
      })
    }
  })
export type Registration = z.infer<typeof RegistrationSchema>

export const LoginSchema = z.object({
  email: z.email('Неверный формат почты'),
  password: z.string('Пароль не указан').min(6, 'Длина пароля от 6 символов')
})
export type Login = z.infer<typeof LoginSchema>

export const CodeLoginSchema = z.object({
  email: z.email('Неверный формат почты'),
  code: codeSchema
})
export type CodeLogin = z.infer<typeof CodeLoginSchema>

export const ResetPasswordSchema = z.object({
  password: z.string('Пароль не указан').min(6, 'Длина пароля от 6 символов')
})
export type ResetPassword = z.infer<typeof ResetPasswordSchema>
