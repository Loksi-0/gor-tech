import * as z from 'zod'
import { codeSchema } from './zod-types/codeSchema'
import { emailSchema } from './zod-types/emailSchema'
import { stringSchema } from './zod-types/stringSchema'

export const RegistrationSchema = z
  .object({
    type: z.literal(
      ['individual', 'legal'],
      'Неверный тип аккаунта. Доступные: individual | legal'
    ),
    name: stringSchema('Введите имя'),
    email: emailSchema,
    phone: stringSchema('Введите телефон').min(17, 'Неверный формат телефона'),
    password: stringSchema('Введите пароль').min(
      6,
      'Длина пароля от 6 символов'
    ),
    confirmedPassword: stringSchema('Повторите пароль'),
    inn: z.string().optional()
  })
  .superRefine((data, ctx) => {
    if (data.password !== data.confirmedPassword) {
      ctx.addIssue({
        code: 'custom',
        message: 'Пароли не совпадают',
        path: ['confirmedPassword']
      })
    }
    if (data.type === 'legal' && !data.inn) {
      ctx.addIssue({
        code: 'custom',
        message: 'ИНН обязателен для юр. лиц',
        path: ['inn']
      })
    }
    if (data.type === 'individual' && data.inn) {
      delete data.inn
    }
  })
export type Registration = z.infer<typeof RegistrationSchema>

export const LoginSchema = z.object({
  email: emailSchema,
  password: stringSchema('Введите пароль').min(6, 'Длина пароля от 6 символов')
})
export type Login = z.infer<typeof LoginSchema>

export const CodeFormSchema = z.object({
  code: codeSchema
})
export type CodeForm = z.infer<typeof CodeFormSchema>

export const CodeLoginSchema = z.object({
  email: emailSchema,
  code: codeSchema
})
export type CodeLogin = z.infer<typeof CodeLoginSchema>

export const CodeLoginFormSchema = z.object({
  email: emailSchema
})
export type CodeLoginForm = z.infer<typeof CodeLoginFormSchema>

export const ResetPasswordSchema = z.object({
  password: stringSchema('Введите пароль').min(6, 'Длина пароля от 6 символов')
})
export type ResetPassword = z.infer<typeof ResetPasswordSchema>
