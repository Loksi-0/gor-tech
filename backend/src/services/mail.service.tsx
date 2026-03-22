import nodemailer from 'nodemailer'
import getEnv from '../helpers/getEnv.js'
import type SMTPTransport from 'nodemailer/lib/smtp-transport/index.js'
import type { MailSchema } from '../validation/index.js'
import crypto from 'node:crypto'
import VerificationMail from '../jsx-components/VerificationMail.js'
import VerificationCode from '../models/VerificationCode.js'

class MailService {
  private transporter: nodemailer.Transporter

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: getEnv('SMTP_HOST'),
      port: Number(getEnv('SMTP_PORT')),
      secure: false,
      auth: {
        user: getEnv('SMTP_USER'),
        pass: getEnv('SMTP_PASSWORD')
      }
    }) satisfies SMTPTransport.Options
  }

  verificationCode = async (data: MailSchema.VerificationCode) => {
    const { email } = data

    const code = crypto.randomInt(0, 999999).toString().padStart(6, '0')

    await VerificationCode.create({ email, code })

    const html = VerificationMail({ code }).toString()

    const mail = await this.transporter.sendMail({
      from: getEnv('SMTP_USER'),
      to: email,
      subject: `Ваш код подтверждения - ${code}`,
      text: '',
      html
    })

    if (getEnv('SMTP_HOST').includes('ethereal')) {
      console.log('Preview URL: %s', nodemailer.getTestMessageUrl(mail))
    }
  }
}

export default new MailService()
