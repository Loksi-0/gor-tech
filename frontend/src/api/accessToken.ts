import Cookies from 'js-cookie'

let accessToken: null | string = null

export const getAccessToken = () => {
  return accessToken
}

export const setAccessToken = (token: string) => {
  accessToken = token
  Cookies.set('accessToken', token)

  return accessToken
}

export const removeAccessToken = () => {
  accessToken = null
  Cookies.remove('accessToken')

  return accessToken
}
