import './helpers/env.js'
import { serve } from '@hono/node-server'
import mongoose from 'mongoose'
import getEnv from './helpers/getEnv.js'
import router from './router.js'
import { timeout } from 'hono/timeout'
import { HTTPException } from 'hono/http-exception'
import { cors } from 'hono/cors'
import { createApp } from './lib/hono.js'
import ERROR_CODES from '../shared/constants/errorCodes.js'
import rateLimit from './helpers/rateLimit.js'
import { serveStatic } from '@hono/node-server/serve-static'
import { compress } from 'hono/compress'

const app = createApp()

app.use(
  '/api/*',
  cors({
    origin: [
      'http://127.0.0.1:3000',
      'http://127.0.0.1:5000',
      'http://localhost:3000',
      'http://localhost:5000',
      'http://gortech.vodkand.ru',
      'https://gortech.vodkand.ru',
      'http://gortech.ru',
      'https://gortech.ru'
    ],
    credentials: true
  })
)
app.use(
  '/api/*',
  timeout(10000, () => {
    const body = JSON.stringify({
      code: ERROR_CODES.REQUEST.TIMEOUT,
      message: 'Не удалось дождаться ответа от сервера'
    })

    const response = new Response(body, {
      status: 408,
      headers: {
        'Content-Type': 'application/json'
      }
    })

    return new HTTPException(408, { res: response })
  })
)
app.use('/uploads/*', serveStatic({ root: './' }))
app.use(rateLimit(1, 90))
app.use('*', compress())

app.route('/api', router)

const connectToDB = async () => {
  try {
    await mongoose.connect(getEnv('DB_URL'))

    console.log('Successfully connected to DB')
  } catch (e) {
    console.log(e)
  }
}

await connectToDB()

serve(
  {
    fetch: app.fetch,
    port: Number(getEnv('PORT'))
  },
  (info) => {
    console.log(`Server is running on port ${String(info.port)}`)
  }
)
