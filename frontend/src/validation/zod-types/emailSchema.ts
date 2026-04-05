import { stringSchema } from './stringSchema'

export const emailSchema = stringSchema('Введите email').regex(
  /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
  'Неверный формат почты'
)
