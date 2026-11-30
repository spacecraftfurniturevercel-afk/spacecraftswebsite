import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname

  // Thank-you page must stay public (payment return often has no session yet)
  if (pathname.startsWith('/orders/success')) {
    return NextResponse.next()
  }

  const cookieHeader = request.headers.get('cookie') || ''
  const hasAuthToken = /sb-[a-z0-9]+-auth-token/.test(cookieHeader)

  if (
    !hasAuthToken &&
    (pathname.startsWith('/account') ||
      pathname.startsWith('/checkout') ||
      pathname.startsWith('/orders'))
  ) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  return NextResponse.next()
}

/** Do not run on the public site — that burned Hobby Active CPU. */
export const config = {
  matcher: [
    '/account',
    '/account/:path*',
    '/checkout',
    '/checkout/:path*',
    '/orders',
    '/orders/:path*',
  ],
}
