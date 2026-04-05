import { cookies } from 'next/headers'

const getAuthCookie = async () => {
  const cookieStore = await cookies()
  const token = cookieStore.get('accessToken')?.value

  return {
    isAuth: !!token,
    token
  }
}

export default getAuthCookie
