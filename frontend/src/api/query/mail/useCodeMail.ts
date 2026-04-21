'use client'

import { MailsService } from '@/api/services'
import type validation from '@/types/apiData'
import { useMutation } from '@tanstack/react-query'

export const useCodeMail = () => {
  const response = useMutation({
    mutationFn: (data: validation.MailSchema.VerificationCode) => {
      return MailsService.verificationCode(data)
    }
  })

  return response
}
