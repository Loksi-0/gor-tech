import z from 'zod'
import objectIdSchema from './objectIdSchema.js'

const jwtPayloadSchema = z.object({
  userId: objectIdSchema
})

export default jwtPayloadSchema
