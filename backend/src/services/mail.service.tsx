/* eslint-disable @typescript-eslint/no-base-to-string */
import nodemailer from 'nodemailer'
import getEnv from '../helpers/getEnv.js'
import type SMTPTransport from 'nodemailer/lib/smtp-transport/index.js'
import type { MailSchema } from '../validation/index.js'
import crypto from 'node:crypto'
import VerificationMail from '../jsx-components/VerificationMail.js'
import VerificationCode from '../models/VerificationCode.js'
import type { OrderDocument } from '../models/Order.js'
import NewStatusMail from '../jsx-components/NewStatusMail.js'
import { statusData } from '../jsx-components/status.data.js'
import type { Types } from 'mongoose'
import User from '../models/User.js'
import apiError from '../helpers/apiError.js'
import ERROR_CODES from '../../shared/constants/errorCodes.js'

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

    const mail = (await this.transporter.sendMail({
      from: getEnv('SMTP_USER'),
      to: email,
      subject: `Ваш код подтверждения - ${code}`,
      text: '',
      html
    })) as SMTPTransport.SentMessageInfo

    if (getEnv('SMTP_HOST').includes('ethereal')) {
      console.log('Preview URL: %s', nodemailer.getTestMessageUrl(mail))
    }
  }

  newStatus = async (
    userId: Types.ObjectId,
    status: OrderDocument['status'],
    orderNumber: string
  ) => {
    try {
      const user = await User.findById(userId)

      if (!user) {
        return apiError(
          ERROR_CODES.USER.NOT_FOUND,
          'Пользователь заказа не найден'
        )
      }

      const html = NewStatusMail({ status, number: orderNumber }).toString()

      const mail = (await this.transporter.sendMail({
        from: getEnv('SMTP_USER'),
        to: user.email,
        subject: `Заказ №${orderNumber} сменил статус на "${statusData[status].title}"`,
        text: '',
        html
      })) as SMTPTransport.SentMessageInfo

      if (getEnv('SMTP_HOST').includes('ethereal')) {
        console.log('Preview URL: %s', nodemailer.getTestMessageUrl(mail))
      }
    } catch {}
  }
}

export default new MailService()
