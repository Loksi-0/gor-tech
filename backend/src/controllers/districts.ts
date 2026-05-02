import rateLimit from '../helpers/rateLimit.js'
import { createApp } from '../lib/hono.js'
import districtService from '../services/district.service.js'

const districts = createApp()

districts.get('/', rateLimit(1, 10), async (c) => {
  const response = await districtService.get()

  return c.json(response)
})

export default districts
