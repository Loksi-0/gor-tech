import { NextRequest, NextResponse } from 'next/server'
import { PAGES } from '@/constants'
import { jwtVerify } from 'jose'

const SECRET = new TextEncoder().encode(process.env.ACCESS_SECRET)

export const proxy = async (req: NextRequest) => {
  const token = req.cookies.get('accessToken')?.value
  const pathname = req.nextUrl.pathname

  if (
    !token &&
    (pathname.startsWith(PAGES.ACCOUNT) ||
      pathname.startsWith(PAGES.ORDER) ||
      pathname.startsWith(PAGES.ADMIN))
  ) {
    return NextResponse.redirect(new URL(PAGES.LOGIN, req.url))
  }

  if (
    token &&
    (pathname.startsWith(PAGES.LOGIN) ||
      pathname.startsWith(PAGES.REGISTRATION))
  ) {
    return NextResponse.redirect(new URL(PAGES.ACCOUNT, req.url))
  }

  try {
    if (!token) {
      return NextResponse.next()
    }

    const { payload } = await jwtVerify(token, SECRET)
    const role = payload.role as 'user' | 'manager' | 'admin'

    if (
      role !== 'user' &&
      (pathname.startsWith(PAGES.ACCOUNT) || pathname.startsWith(PAGES.ORDER))
    ) {
      return NextResponse.redirect(new URL(PAGES.ADMIN, req.url))
    }

    return NextResponse.next()
  } catch {
    return NextResponse.redirect(new URL(PAGES.LOGIN, req.url))
  }
}
