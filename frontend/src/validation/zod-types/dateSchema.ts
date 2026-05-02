import { stringSchema } from './stringSchema'
import timestampSchema from './timestampSchema'

export const dateSchema = stringSchema('Укажите дату')
  .regex(
    /^[0-3][0-9].(0[0-9]|1[0-2]).20[0-9][0-9]$/,
    'Некорректная дата. Она должна существовать и не быть раньше сегодняшнего дня'
  )
  .refine((val) => {
    const [day, month, year] = val.split('.').map(Number)
    const date = new Date(year, month - 1, day)
    const timestamp = date.getTime()

    const result = timestampSchema.safeParse(timestamp)

    return (
      date.getFullYear() === year &&
      date.getMonth() === month - 1 &&
      date.getDate() === day &&
      result.success
    )
  }, 'Некорректная дата. Она должна существовать и не быть раньше сегодняшнего дня')
  .transform((val) => {
    const [day, month, year] = val.split('.').map(Number)
    const date = new Date(year, month - 1, day)

    return date.getTime()
  })
