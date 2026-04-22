import Cookies from 'js-cookie'

let token: string | null = null

export const setAccessToken = (newToken: string) => {
  token = newToken
  return token
}

export const getAccessToken = () => {
  return token
}

export const removeAccessToken = () => {
  Cookies.remove('accessToken')
  token = null
}
