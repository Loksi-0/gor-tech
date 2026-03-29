import fingerprintOptions from '@/api/fingerprintOptions'
import extendApi from '@/shared/functions/extendApi'
import { type apiResponse } from '@/types/apiData'
import validation from '@/types/apiData'

const auth = extendApi('/auth')
type AuthResponse = apiResponse['Auth']

export const registration = (
  data: validation.AuthSchema.Registration,
  fingerprint: string
) => {
  return auth.post<AuthResponse['registration']>(
    '/registration',
    data,
    fingerprintOptions(fingerprint)
  )
}

export const login = (
  data: validation.AuthSchema.Login,
  fingerprint: string
) => {
  return auth.post<AuthResponse['login']>(
    '/login',
    data,
    fingerprintOptions(fingerprint)
  )
}

export const codeLogin = (
  data: validation.AuthSchema.CodeLogin,
  fingerprint: string
) => {
  return auth.post<AuthResponse['codeLogin']>(
    '/login-with-code',
    data,
    fingerprintOptions(fingerprint)
  )
}

export const me = () => {
  return auth.get<AuthResponse['me']>('/me')
}

export const logoutAll = () => {
  return auth.post<AuthResponse['logoutAll']>('/logout-all')
}

export const logoutOne = () => {
  return auth.post<AuthResponse['logoutOne']>('/logout-one')
}

export const resetPassword = (data: validation.AuthSchema.ResetPassword) => {
  return auth.put<AuthResponse['resetPassword']>('/change-password', data)
}
