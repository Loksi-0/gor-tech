import z from 'zod'

export const stringSchema = (message: string) => {
  return z.string().refine((val) => !!val, {
    message
  })
}
