import extendApi from '@/shared/functions/extendApi'
import type { apiResponse } from '@/types/apiData'
import type validation from '@/types/apiData'

const mails = extendApi('/mails')
type MailResponse = apiResponse['Mail']

export const verificationCode = (
  data: validation.MailSchema.VerificationCode
) => {
  return mails.post<MailResponse['verificationCode']>(
    '/verification-code',
    data
  )
}
