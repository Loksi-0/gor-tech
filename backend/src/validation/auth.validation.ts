import * as z from 'zod'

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
    inn: z.string().optional()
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

// export const UpdateSchema = z.object({
//   type: z.literal(['individual', 'legal']),
//   name: z.string(),
//   phone: z.string(),
//   inn: z.string().optional()
// })
// export type Update = z.infer<typeof UpdateSchema>

// export const UpdateRoleSchema = z.object({
//   userId: objectIdSchema,
//   newRole: z.literal(['user', 'manager'])
// })
// export type UpdateRole = z.infer<typeof UpdateRoleSchema>

// export const DeleteSchema = z.object({
//   userId: objectIdSchema
// })
// export type Delete = z.infer<typeof DeleteSchema>
