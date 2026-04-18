import Cookies from 'js-cookie'

export const getAccessToken = () => {
  const token = Cookies.get('accessToken') || null

  return token
}

export const removeAccessToken = () => {
  Cookies.remove('accessToken')
}
