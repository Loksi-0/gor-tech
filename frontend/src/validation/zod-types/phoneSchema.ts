import { stringSchema } from './stringSchema'

export const phoneSchema = stringSchema('Введите телефон').min(
  17,
  'Неверный формат телефона'
)
