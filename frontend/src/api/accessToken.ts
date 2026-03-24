let accessToken: null | string = null

export const getAccessToken = () => {
  return accessToken
}

export const setAccessToken = (token: string) => {
  accessToken = token
  return accessToken
}

export const removeAccessToken = () => {
  accessToken = null
  return accessToken
}
