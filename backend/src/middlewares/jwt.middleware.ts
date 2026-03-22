import { jwt } from 'hono/jwt'
import getEnv from '../helpers/getEnv.js'

const protectMiddleware = jwt({
  secret: getEnv('ACCESS_SECRET'),
  alg: 'HS256'
})

export default protectMiddleware
