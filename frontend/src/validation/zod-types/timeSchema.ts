import { stringSchema } from './stringSchema'

export const timeSchema = stringSchema('Укажите время')
  .regex(/^([0-1][0-9]|2[0-3]):[0-5][0-9]$/, 'Неверный формат времени')
  .transform((val) => {
    const [hours, minutes] = val.split(':').map(Number)

    const hoursMs = hours * 60 * 60 * 1000
    const minutesMs = minutes * 60 * 1000

    return hoursMs + minutesMs
  })
