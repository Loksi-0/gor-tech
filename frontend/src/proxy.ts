import { NextResponse, type NextRequest } from 'next/server'
import { PAGES } from '@/constants'

export const proxy = (req: NextRequest) => {
  const token = req.cookies.get('accessToken')?.value
  const pathname = req.nextUrl.pathname

  if (
    !token &&
    (pathname.startsWith(PAGES.ACCOUNT) || pathname.startsWith(PAGES.ORDER))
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

  return NextResponse.next()
}
