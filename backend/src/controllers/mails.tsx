import rateLimit from '../helpers/rateLimit.js'
import NewStatusMail from '../jsx-components/NewStatusMail.js'
import { createApp } from '../lib/hono.js'
import { validate } from '../lib/validate.js'
import MailService from '../services/mail.service.js'
import { MailSchema } from '../validation/index.js'

const mails = createApp()

mails.post(
  '/verification-code',
  validate('json', MailSchema.VerificationCodeSchema),
  rateLimit(1, 2),
  async (c) => {
    const body = c.req.valid('json')

    await MailService.verificationCode(body)

    return c.text('')
  }
)

export default mails
