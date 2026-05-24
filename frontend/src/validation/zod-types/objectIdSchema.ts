import * as z from 'zod'

const objectIdSchema = (message?: string) => {
  return z.string(message).refine((val) => val.length >= 24, {
    message: 'Невалидный формат ObjectId'
  })
}

export default objectIdSchema
